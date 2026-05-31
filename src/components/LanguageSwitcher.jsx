import { Languages } from 'lucide-react'
import { useTranslation } from 'react-i18next'

const LanguageSwitcher = ({ showLabel = false, className = '' }) => {
  const { t, i18n } = useTranslation()
  const currentLanguage = i18n.language?.startsWith('ru') ? 'ru' : 'en'

  const handleLanguageChange = (language) => {
    i18n.changeLanguage(language)
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('i18nextLng', language)
      window.localStorage.setItem('movieTrackerLanguage', language.toUpperCase())
    }
  }

  return (
    <div className={className}>
      {showLabel && (
        <div className="mb-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">
          <Languages className="h-4 w-4" />
          {t('sidebar.language')}
        </div>
      )}
      <div className="relative grid grid-cols-2 rounded-full border border-white/10 bg-black/25 p-1 shadow-inner shadow-black/30">
        <span
          className={`absolute bottom-1 top-1 w-[calc(50%-0.25rem)] rounded-full bg-[#007bff] shadow-lg shadow-[#007bff]/25 transition-all duration-300 ${
            currentLanguage === 'ru' ? 'left-[calc(50%+0.125rem)]' : 'left-1'
          }`}
          aria-hidden="true"
        />
        {['en', 'ru'].map((language) => (
          <button
            key={language}
            type="button"
            onClick={() => handleLanguageChange(language)}
            className={`relative z-10 rounded-full px-3 py-2 text-xs font-bold transition-all duration-300 ${
              currentLanguage === language ? 'text-white' : 'text-slate-400 hover:text-white'
            }`}
            aria-pressed={currentLanguage === language}
          >
            {language.toUpperCase()}
          </button>
        ))}
      </div>
    </div>
  )
}

export default LanguageSwitcher
