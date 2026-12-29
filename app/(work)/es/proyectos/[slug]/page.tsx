import { notFound } from 'next/navigation'
import CaseView from '@/components/site/views/CaseView'
import { CASES, findCase } from '@/lib/content/work'
import { caseMetadata } from '@/lib/work-meta'

export const dynamicParams = false

export function generateStaticParams() {
  return CASES.map(x => ({ slug: x.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const study = findCase((await params).slug)
  return study ? caseMetadata('es', study) : {}
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const study = findCase((await params).slug)
  if (!study) notFound()
  return <CaseView locale="es" study={study} />
}
