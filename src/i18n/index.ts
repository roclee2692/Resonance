import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import zh from './zh.json'
import en from './en.json'

i18n.use(initReactI18next).init({
  resources: {
    zh: { translation: zh },
    en: { translation: en },
  },
  lng: localStorage.getItem('resonance_lang') ?? localStorage.getItem('duolog_lang') ?? 'zh',
  fallbackLng: 'zh',
  interpolation: { escapeValue: false },
})

// Keep <html lang> in sync for a11y / SEO. i18n uses 'zh'/'en'; the document
// prefers the region-qualified 'zh-CN' for Simplified Chinese.
function syncHtmlLang(lng: string) {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lng.startsWith('zh') ? 'zh-CN' : lng
  }
}

syncHtmlLang(i18n.resolvedLanguage ?? i18n.language ?? 'zh')

i18n.on('languageChanged', (lng: string) => {
  localStorage.setItem('resonance_lang', lng)
  syncHtmlLang(lng)
})

export default i18n
