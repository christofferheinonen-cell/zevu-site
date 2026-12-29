'use client'
import { trackWhatsAppClick } from '@/lib/ga'
import { trackContact } from '@/lib/meta-pixel'
import { WHATSAPP_NUMBER } from '@/lib/seo'

function onClick() {
  trackWhatsAppClick()
  trackContact()
}

/**
 * Link to a WhatsApp chat with Zevu. Use it for every wa.me link, so each click
 * is counted. `message` is prefilled in the chat; the visitor still has to send it.
 */
export function WhatsAppLink({ children, className, message }: { children: React.ReactNode; className?: string; message?: string }) {
  const href = `https://wa.me/${WHATSAPP_NUMBER}${message ? `?text=${encodeURIComponent(message)}` : ''}`
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className} onClick={onClick}>
      {children}
    </a>
  )
}

export function WhatsAppButton({ label, message }: { label: string; message?: string }) {
  return (
    <WhatsAppLink message={message} className="zv-btn">
      {label}
    </WhatsAppLink>
  )
}
