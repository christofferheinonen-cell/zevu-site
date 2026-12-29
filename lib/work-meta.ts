import { getContent, type Locale } from '@/lib/content'
import { CASES, WORK_PATHS, WORK_UI, casePath, shareImage, type CaseStudy } from '@/lib/content/work'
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
