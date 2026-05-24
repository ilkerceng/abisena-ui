import { format, parseISO, isValid } from 'date-fns'
import { enUS, tr } from 'date-fns/locale'

const locales = { en: enUS, tr } as const

export type AppLocale = keyof typeof locales

export function formatDate(
  value: string | Date | null | undefined,
  pattern = 'dd MMM yyyy',
  locale: AppLocale = 'en',
): string {
  if (!value) return '—'
  const date = typeof value === 'string' ? parseISO(value) : value
  if (!isValid(date)) return '—'
  return format(date, pattern, { locale: locales[locale] })
}

export function formatDateTime(
  value: string | Date | null | undefined,
  locale: AppLocale = 'en',
): string {
  return formatDate(value, 'dd MMM yyyy HH:mm', locale)
}

export function toInputDate(value: string | null | undefined): string {
  if (!value) return ''
  const date = parseISO(value)
  if (!isValid(date)) return ''
  return format(date, 'yyyy-MM-dd')
}
