import type { Locale } from '@/lib/content'
import type { LegalPage } from '@/lib/content/legal'
import { CookiesEn, LegalNoticeEn, PrivacyEn } from './en'
import { CookiesEs, LegalNoticeEs, PrivacyEs } from './es'

export const LEGAL_CONTENT: Record<Locale, Record<LegalPage, () => React.ReactNode>> = {
  en: { 'legal-notice': LegalNoticeEn, privacy: PrivacyEn, cookies: CookiesEn },
  es: { 'legal-notice': LegalNoticeEs, privacy: PrivacyEs, cookies: CookiesEs },
}
