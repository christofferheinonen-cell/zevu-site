import { NextResponse } from 'next/server'
import { deleteLead } from '@/lib/leads'

// Session and same-origin checks for /api/admin are done in proxy.ts.
export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  try {
    if (!(await deleteLead(id))) return NextResponse.json({ error: 'not_found' }, { status: 404 })
  } catch (err) {
    console.error('[leads] delete failed:', err)
    return NextResponse.json({ error: 'storage_unavailable' }, { status: 503 })
  }
  return NextResponse.json({ ok: true })
}
