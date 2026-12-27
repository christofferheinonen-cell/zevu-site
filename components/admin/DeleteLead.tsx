'use client'
import { useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'

export default function DeleteLead({ id, name }: { id: string; name: string }) {
  const router = useRouter()
  const [deleting, setDeleting] = useState(false)
  const [refreshing, startTransition] = useTransition()
  const busy = deleting || refreshing

  async function remove() {
    if (!confirm(`Delete the enquiry from “${name}”? This can’t be undone.`)) return
    setDeleting(true)
    try {
      const res = await fetch(`/api/admin/leads/${encodeURIComponent(id)}`, { method: 'DELETE' })
      // 404: already deleted, for example in another tab. Refreshing removes the row.
      if (res.ok || res.status === 404) startTransition(() => router.refresh())
      else if (res.status === 401) alert('You have been logged out. Log in again to delete this enquiry.')
      else alert('Could not delete the enquiry. Please try again.')
    } catch {
      alert('Could not delete the enquiry. Check your connection and try again.')
    } finally {
      setDeleting(false)
    }
  }

  return (
    <button type="button" className="adm-btn adm-btn--danger" onClick={remove} disabled={busy} aria-label={`Delete the enquiry from ${name}`}>
      {busy ? 'Deleting…' : 'Delete'}
    </button>
  )
}
