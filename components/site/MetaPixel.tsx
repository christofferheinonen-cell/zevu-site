'use client'
import Script from 'next/script'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { setPixelActive, trackPageView } from '@/lib/meta-pixel'

/**
 * Meta Pixel. Render only once cookies are accepted.
 * - `disablePushState`: the script would otherwise send its own PageView on
 *   every history change, on top of the ones sent here.
 * - `allowDuplicatePageViews`: without it the script drops every PageView after
 *   the first, so client-side route changes would not be counted.
 * - `autoConfig: false`: no automatic button-click or page-metadata events.
 * - No <noscript> image: without JavaScript nobody can have consented.
 */
export default function MetaPixel({ pixelId }: { pixelId: string }) {
  const pathname = usePathname()
  const [ready, setReady] = useState(false)
  // Unknown /admin URLs render the public "not found" page.
  const enabled = !/^\/admin(\/|$)/.test(pathname)

  useEffect(() => {
    if (!ready || !enabled) return
    setPixelActive(true)
    trackPageView(pathname)
    return () => setPixelActive(false)
  }, [ready, enabled, pathname])

  if (!enabled) return null
  return (
    <Script id="meta-pixel" strategy="afterInteractive" onReady={() => setReady(true)}>
      {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq.disablePushState = true;
fbq.allowDuplicatePageViews = true;
fbq('set', 'autoConfig', false, '${pixelId}');
fbq('init', '${pixelId}');`}
    </Script>
  )
}
