/** GA4 events for the ways to get in touch. The admin Analytics page reports on them. */
export const LEAD_EVENT = 'generate_lead'
export const WHATSAPP_EVENT = 'whatsapp_click'

/**
 * `gtag` only exists once the visitor has accepted analytics cookies, so
 * nothing is sent without consent. Never pass form data here.
 */
function track(event: string, params: Record<string, string> = {}) {
  try {
    ;(window as unknown as { gtag?: (...args: unknown[]) => void }).gtag?.('event', event, {
      ...params,
      // Set explicitly: after client-side navigation the tag may still hold the first page's URL.
      page_location: window.location.href,
    })
  } catch {
    /* broken or blocked analytics must never affect the site */
  }
}

/** A form was accepted by the server. */
export function trackGaLead(form: 'demo' | 'contact') {
  track(LEAD_EVENT, { form_type: form })
}

/** A WhatsApp link was clicked. Says nothing about whether a message was sent. */
export function trackWhatsAppClick() {
  track(WHATSAPP_EVENT)
}
