'use client'
import { trackWhatsAppClick } from '@/lib/ga'
import { WHATSAPP_NUMBER } from '@/lib/seo'
import { WhatsAppIcon } from './Icons'

/** Link to a WhatsApp chat with Zevu. Use it for every wa.me link, so each click is counted. */
export function WhatsAppLink({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" className={className} onClick={trackWhatsAppClick}>
      {children}
    </a>
  )
}

export function WhatsAppButton({ label, variant }: { label: string; variant?: 'light' }) {
  return (
    <WhatsAppLink className={`zv-btn${variant ? ` zv-btn--${variant}` : ''}`}>
      {label}
      <span className="zv-btn-ico"><WhatsAppIcon /></span>
    </WhatsAppLink>
  )
}
