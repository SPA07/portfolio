import i18n from 'i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import { initReactI18next } from 'react-i18next'
import en from './locales/en.json'
import es from './locales/es.json'

export const SUPPORTED_LANGUAGES = [
  { code: 'es', label: 'ES', name: 'Español' },
  { code: 'en', label: 'EN', name: 'English' },
]

const resources = {
  es: { translation: es },
  en: { translation: en },
}

const syncDocumentAttributes = (lng) => {
  if (typeof document === 'undefined') return
  const resolved = lng?.split('-')[0] || 'es'
  document.documentElement.lang = resolved
  document.title = i18n.t('meta.title')
}

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'es',
    supportedLngs: SUPPORTED_LANGUAGES.map((lang) => lang.code),
    nonExplicitSupportedLngs: true,
    load: 'languageOnly',
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
      lookupLocalStorage: 'portfolio-lang',
    },
  })

syncDocumentAttributes(i18n.resolvedLanguage)
i18n.on('languageChanged', syncDocumentAttributes)

export default i18n
