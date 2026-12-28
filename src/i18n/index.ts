import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import uzCommon from '@/locales/uz/common.json'

// Uzbek (Latin) is the only language today. To add Russian: create
// src/locales/ru/common.json with the same keys and register it below.
export const defaultNS = 'common'
export const supportedLanguages = ['uz'] as const
export type Language = (typeof supportedLanguages)[number]

export const resources = {
  uz: { common: uzCommon },
} as const

void i18n.use(initReactI18next).init({
  resources,
  lng: 'uz',
  fallbackLng: 'uz',
  supportedLngs: supportedLanguages,
  defaultNS,
  ns: [defaultNS],
  interpolation: { escapeValue: false }, // React already escapes output
  returnNull: false,
})

i18n.on('languageChanged', (lng) => {
  document.documentElement.lang = lng
})

export default i18n
