import 'server-only'
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { unstable_rethrow } from 'next/navigation'
import { getRedis } from './redis'
import type { Utm } from './utm'

export interface Lead {
  id: string
  createdAt: string
  source: string
  company: string
  industry: string
  runsAds: 'yes' | 'no' | null
  budget: string
  satisfaction: number | null
  name: string
  email: string
  phone: string
  message?: string
  /** The label of the ad link the visitor arrived from. null: no label. Missing: saved before labels were recorded. */
  utm?: Utm | null
}

// Production (Vercel) runs on a read-only filesystem, so leads are stored in
// Redis (Vercel KV / Upstash) there. Local dev falls back to a JSON file so
// it keeps working without that integration configured.
const REDIS_KEY = 'zevu:leads'
const FILE = path.join(process.cwd(), 'data', 'leads.json')

function readFileLeads(): Lead[] {
  try {
    return JSON.parse(fs.readFileSync(FILE, 'utf-8'))
  } catch {
    return []
  }
}

function writeFileLeads(leads: Lead[]): void {
  fs.mkdirSync(path.dirname(FILE), { recursive: true })
  fs.writeFileSync(FILE, JSON.stringify(leads, null, 2))
}

export async function getLeads(): Promise<Lead[]> {
  const redis = getRedis()
  if (!redis) return readFileLeads()
  // The Upstash client deserializes JSON automatically, so we get Lead objects
  // back directly — no manual JSON.parse (which would double-decode and throw).
  return await redis.lrange<Lead>(REDIS_KEY, 0, -1)
}

/** Like getLeads, but reports an unreachable database instead of throwing. */
export async function getLeadsSafe(): Promise<{ leads: Lead[]; error?: string }> {
  try {
    return { leads: await getLeads() }
  } catch (err) {
    unstable_rethrow(err)
    console.error('[leads] storage unreachable:', err)
    return { leads: [], error: err instanceof Error ? err.message : String(err) }
  }
}

export async function appendLead(input: Omit<Lead, 'id' | 'createdAt'>): Promise<Lead> {
  const lead: Lead = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    ...input,
  }
  const redis = getRedis()
  if (redis) {
    // Pass the object directly; the Upstash client serializes it.
    await redis.rpush(REDIS_KEY, lead)
  } else {
    const leads = readFileLeads()
    leads.push(lead)
    writeFileLeads(leads)
  }
  return lead
}

// Finds the entry by id and removes it in one step, so an enquiry arriving at
// the same moment can't shift the list and cause the wrong one to be deleted.
const DELETE_SCRIPT = `
for _, raw in ipairs(redis.call('LRANGE', KEYS[1], 0, -1)) do
  local ok, lead = pcall(cjson.decode, raw)
  if ok and type(lead) == 'table' and lead.id == ARGV[1] then
    return redis.call('LREM', KEYS[1], 1, raw)
  end
end
return 0`

/** Permanently deletes one enquiry. Returns false if there is none with this id. */
export async function deleteLead(id: string): Promise<boolean> {
  const redis = getRedis()
  if (redis) return Number(await redis.eval(DELETE_SCRIPT, [REDIS_KEY], [id])) > 0
  const leads = readFileLeads()
  const rest = leads.filter(l => l.id !== id)
  if (rest.length === leads.length) return false
  writeFileLeads(rest)
  return true
}
