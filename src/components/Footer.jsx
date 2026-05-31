import React from 'react'
import { Link } from 'react-router-dom'
import { translations } from '../utils/translations'
import { useLanguage } from '../context/LanguageContext'

export default function Footer() {
  const { lang } = useLanguage()
  const t = translations[lang] || translations.RU

  return (
    <footer className="bg-[#0b0f19] border-t border-slate-800/80 py-10 px-6 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        
        {/* Сол тарап: Логотип жана кыскача текст */}
        <div className="flex-1 min-w-[250px]">
          <h2 className="text-2xl font-bold text-white tracking-wider mb-3">
            MOVIE TRACKER
          </h2>
          <p className="text-gray-400 text-sm max-w-sm leading-relaxed">
            {t.footerDesc}
          </p>
        </div>

        {/* Ортосу: Шилтемелер (Quick Links) - Тексттердин туура батышы үчүн таза иерархия */}
        <div className="flex-1 min-w-[180px]">
          <h3 className="text-white font-semibold mb-4 tracking-wide text-lg">
            {t.footerQuickLinks}
          </h3>
          <ul className="space-y-2.5">
            <li>
              <Link to="/privacy" className="text-gray-400 hover:text-[#00f0ff] text-sm transition-colors duration-200">
                {t.linkPrivacy}
              </Link>
            </li>
            <li>
              <Link to="/terms" className="text-gray-400 hover:text-[#00f0ff] text-sm transition-colors duration-200">
                {t.linkTerms}
              </Link>
            </li>
            <li>
              <Link to="/about" className="text-gray-400 hover:text-[#00f0ff] text-sm transition-colors duration-200">
                {t.linkAbout}
              </Link>
            </li>
          </ul>
        </div>

        {/* Оң тарап: Социалдык тармактар - Даяр жана таза кооз иконкалар (SVG) */}
        <div className="flex flex-col items-start md:items-end gap-3">
          <h3 className="text-white font-semibold tracking-wide text-sm uppercase opacity-60">
            {t.footerFollowUs}
          </h3>
          <div className="flex items-center gap-4">
            
            {/* Facebook */}
            <a 
              href="https://facebook.com" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex items-center justify-center w-11 h-11 rounded-full bg-slate-800/40 text-gray-400 hover:bg-[#00f0ff] hover:text-black hover:scale-110 transition-all duration-300"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
              </svg>
            </a>

            {/* Telegram */}
            <a 
              href="https://t.me" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Telegram"
              className="flex items-center justify-center w-11 h-11 rounded-full bg-slate-800/40 text-gray-400 hover:bg-[#00f0ff] hover:text-black hover:scale-110 transition-all duration-300"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.2-.08-.06-.19-.04-.27-.02-.12.02-1.96 1.25-5.54 3.69-.52.36-1 .53-1.42.52-.47-.01-1.37-.26-2.03-.48-.82-.27-1.47-.42-1.42-.88.03-.24.35-.49.97-.74 3.79-1.65 6.32-2.74 7.59-3.27 3.61-1.5 4.36-1.76 4.85-1.77.11 0 .35.03.5.16.13.12.16.29.18.41-.01.03-.01.07-.02.09z" />
              </svg>
            </a>

            {/* Instagram */}
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex items-center justify-center w-11 h-11 rounded-full bg-slate-800/40 text-gray-400 hover:bg-[#00f0ff] hover:text-black hover:scale-110 transition-all duration-300"
            >
              <svg className="w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>

            {/* GitHub - Кемчиликсиз таза расмий Silhouette иконкасы */}
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex items-center justify-center w-11 h-11 rounded-full bg-slate-800/40 text-gray-400 hover:bg-[#00f0ff] hover:text-black hover:scale-110 transition-all duration-300"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.167 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.577.688.479C19.138 20.164 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
              </svg>
            </a>

          </div>
        </div>

      </div>
      
      {/* Төмөнкү Автордук укук сызыгы */}
      <div className="max-w-7xl mx-auto border-t border-slate-800/40 mt-8 pt-6 text-center">
        <p className="text-gray-500 text-xs">
          &copy; {new Date().getFullYear()} {t.footerRights}
        </p>
      </div>
    </footer>
  );
}
