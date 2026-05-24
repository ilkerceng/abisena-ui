import i18n from 'i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import { initReactI18next } from 'react-i18next'

import enCommon from '@/locales/en/common.json'
import enPatients from '@/locales/en/patients.json'
import trCommon from '@/locales/tr/common.json'
import trPatients from '@/locales/tr/patients.json'

export const defaultNS = 'common'
export const resources = {
  en: {
    common: enCommon,
    patients: enPatients,
  },
  tr: {
    common: trCommon,
    patients: trPatients,
  },
} as const

export type AppLanguage = keyof typeof resources

/** Each language label is shown in its own language (endonym). */
export const LANGUAGE_NATIVE_LABELS: Record<AppLanguage, string> = {
  en: 'English',
  tr: 'Türkçe',
}

export function resolveAppLanguage(language: string): AppLanguage {
  return language.startsWith('tr') ? 'tr' : 'en'
}

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    defaultNS,
    fallbackLng: 'en',
    supportedLngs: ['en', 'tr'],
    interpolation: { escapeValue: false },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },
  })

export default i18n
