/**
 * Calls to the Meta Pixel. Nothing is sent unless <MetaPixel> is mounted,
 * which only happens once cookies are accepted. Never pass form data here.
 */
type Fbq = (...args: unknown[]) => void

let active = false
let lastPath: string | null = null

function fbq(...args: unknown[]) {
  try {
    ;(window as unknown as { fbq?: Fbq }).fbq?.(...args)
  } catch {
    /* a broken or blocked pixel must never affect the site */
  }
}

export function setPixelActive(on: boolean) {
  active = on
}

/** One PageView per page: repeated calls for the same path (remounts) are ignored. */
export function trackPageView(path: string) {
  if (!active || path === lastPath) return
  lastPath = path
  fbq('track', 'PageView')
}

/**
 * Sent along with both Lead and Contact, so an ad set, which optimises for a
 * single event, can count demo forms and WhatsApp clicks together.
 */
function trackEnquiry() {
  fbq('trackCustom', 'Enquiry')
}

/** A demo request was accepted by the server. */
export function trackLead() {
  if (!active) return
  fbq('track', 'Lead')
  trackEnquiry()
}

/** A WhatsApp link was clicked. Kept apart from Lead: a click is not a sent message. */
export function trackContact() {
  if (!active) return
  fbq('track', 'Contact')
  trackEnquiry()
}

/** Consent withdrawn: stop events and cookie writes from the loaded script. */
export function stopPixel() {
  active = false
  fbq('consent', 'revoke')
}
