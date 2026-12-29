import { getContent, type Locale } from '@/lib/content'
import { CASES, WORK_PATHS, WORK_UI, casePath, shareImage, type CaseStudy } from '@/lib/content/work'
import { sitePath, type ConceptSite } from '@/lib/content/concepts/shared'
import { buildMetadata } from '@/lib/seo'

export const workMetadata = (locale: Locale) =>
  buildMetadata({ path: WORK_PATHS[locale], ...WORK_UI[locale].meta, images: [shareImage(CASES[0].slug)], locale: getContent(locale).ogLocale, languages: WORK_PATHS })

export const caseMetadata = (locale: Locale, study: CaseStudy) =>
  buildMetadata({
    path: casePath(locale, study.slug),
    ...study.copy[locale].meta,
    images: [shareImage(study.slug)],
    locale: getContent(locale).ogLocale,
    languages: { en: casePath('en', study.slug), es: casePath('es', study.slug) },
  })

/** Concept websites are for people coming from a case study: kept out of search, so nobody takes the venue for a real one. */
export const conceptMetadata = (locale: Locale, slug: ConceptSite, meta: { title: string; description: string }) => ({
  ...buildMetadata({
    path: sitePath(locale, slug),
    ...meta,
    images: [shareImage(slug)],
    locale: getContent(locale).ogLocale,
    languages: { en: sitePath('en', slug), es: sitePath('es', slug) },
  }),
  robots: { index: false, follow: true },
})
