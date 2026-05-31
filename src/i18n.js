import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './locales/en.json'
import ru from './locales/ru.json'

const savedLanguage =
  typeof window !== 'undefined'
    ? window.localStorage.getItem('i18nextLng') || window.localStorage.getItem('movieTrackerLanguage')?.toLowerCase()
    : null

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    ru: { translation: ru },
  },
  lng: savedLanguage === 'ru' ? 'ru' : 'en',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
})

export default i18n
