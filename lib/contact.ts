/** A contact field that takes either an email address or a phone number. Shared by the preview form and /api/leads. */
export const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/

export type ParsedContact = { email: string; phone: '' } | { email: ''; phone: string }

/** Returns the value as an email or a phone number, or null if it is neither. */
export function parseContact(raw: string): ParsedContact | null {
  // Numbers pasted from a phone's contacts can carry invisible direction marks and odd spaces.
  const value = raw.replace(/[\u200B-\u200F\u202A-\u202E\u2060-\u2069\uFEFF]/g, '').replace(/\s+/g, ' ').trim()
  if (value.length > 200) return null
  if (EMAIL_RE.test(value)) return { email: value, phone: '' }
  if (value.length > 50 || !/^(\+|\()?[\d\s().\-–/+]+$/.test(value) || value.lastIndexOf('+') > 1) return null
  const digits = value.replace(/\D/g, '')
  // Without a country code a Spanish number has 9 digits. With one, the shortest are 8 and the longest 15.
  const international = value.includes('+') || digits.startsWith('00')
  const count = digits.startsWith('00') ? digits.length - 2 : digits.length
  return count >= (international ? 8 : 9) && count <= 15 ? { email: '', phone: value } : null
}

/** The number as wa.me needs it, or null when the country code is unknown. */
export function whatsAppNumber(phone: string): string | null {
  const digits = phone.replace(/\D/g, '')
  // "+44 (0)20 …": the bracketed zero is not dialled from abroad.
  if (phone.includes('+')) return phone.replace('(0)', '').replace(/\D/g, '')
  if (digits.startsWith('00')) return digits.slice(2)
  return /^[6-9]\d{8}$/.test(digits) ? `34${digits}` : null
}
