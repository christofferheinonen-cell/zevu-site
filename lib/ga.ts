/** The GA4 event sent when the server accepts a form. The admin Analytics page reports on it. */
export const LEAD_EVENT = 'generate_lead'

/**
 * A form was accepted by the server. `gtag` only exists once the visitor has
 * accepted analytics cookies, so nothing is sent without consent. Never pass
 * form data here.
 */
export function trackGaLead(form: 'demo' | 'contact') {
  try {
    ;(window as unknown as { gtag?: (...args: unknown[]) => void }).gtag?.('event', LEAD_EVENT, {
      form_type: form,
      // Set explicitly: after client-side navigation the tag may still hold the first page's URL.
      page_location: window.location.href,
    })
  } catch {
    /* broken or blocked analytics must never affect the site */
  }
}
