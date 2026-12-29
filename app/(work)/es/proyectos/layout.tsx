import SiteShell from '@/components/site/views/SiteShell'

export default function WorkLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell locale="es">{children}</SiteShell>
}
