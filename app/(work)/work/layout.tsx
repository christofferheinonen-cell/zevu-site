import LightShell from '@/components/site/views/LightShell'

export default function WorkLayout({ children }: { children: React.ReactNode }) {
  return <LightShell locale="en">{children}</LightShell>
}
