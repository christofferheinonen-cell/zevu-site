import { ImageResponse } from 'next/og'
import { loadGoogleFont } from '@/lib/og-font'

export const OG_SIZE = { width: 1200, height: 630 }
const size = OG_SIZE

export async function renderOg({ line1, line2, tagline, small = false }: { line1: string; line2: string; tagline: string; small?: boolean }) {
  const [heading, text, logo] = await Promise.all([
    loadGoogleFont('Inter+Tight', 'wght@500', `${line1}${line2}`),
    loadGoogleFont('Inter+Tight', 'wght@400', tagline),
    loadGoogleFont('Fraunces', 'ital,opsz,wght@1,144,400', 'zevu.'),
  ])
  const fonts = [
    heading && { name: 'Inter Tight', data: heading, style: 'normal' as const, weight: 500 as const },
    text && { name: 'Inter Tight', data: text, style: 'normal' as const, weight: 400 as const },
    logo && { name: 'Fraunces', data: logo, style: 'italic' as const, weight: 400 as const },
  ].filter(f => !!f)

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#ffffff',
          color: '#0e0e0d',
          padding: '64px 72px',
          fontFamily: heading || text ? 'Inter Tight' : 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 28, fontWeight: 400, color: '#4a4a47' }}>
          <div style={{ display: 'flex', fontFamily: logo ? 'Fraunces' : 'serif', fontStyle: 'italic', fontSize: 52, letterSpacing: -2, color: '#0e0e0d' }}>
            zevu<span style={{ color: '#ff4a24' }}>.</span>
          </div>
          <div style={{ display: 'flex' }}>{tagline}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', fontWeight: 500, fontSize: small ? 84 : 160, lineHeight: small ? 1 : 0.92, letterSpacing: small ? -3 : -6 }}>
          <div style={{ display: 'flex' }}>{line1}</div>
          <div style={{ display: 'flex' }}>{line2}</div>
        </div>
      </div>
    ),
    { ...size, fonts: fonts.length ? fonts : undefined }
  )
}
