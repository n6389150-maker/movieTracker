import { useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronRight, Home, Info, LogIn, Phone, Search, UserPlus, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const LABELS = {
  EN: { menu: 'Menu', subtitle: 'Quick navigation', search: 'SEARCH', searchPlaceholder: 'Search products', profile: 'PROFILE', navigation: 'NAVIGATION', account: 'ACCOUNT', home: 'Home', about: 'About', contact: 'Contacts', login: 'Login', register: 'Registration' },
  RU: { menu: 'Меню', subtitle: 'Быстрая навигация', search: 'ПОИСК', searchPlaceholder: 'Поиск продуктов', profile: 'ПРОФИЛЬ', navigation: 'НАВИГАЦИЯ', account: 'АККАУНТ', home: 'Главная', about: 'О нас', contact: 'Контакты', login: 'Войти', register: 'Регистрация' },
  KG: { menu: 'Меню', subtitle: 'Ыкчам навигация', search: 'ИЗДӨӨ', searchPlaceholder: 'Продукция издөө', profile: 'ПРОФИЛЬ', navigation: 'НАВИГАЦИЯ', account: 'АККАУНТ', home: 'Башкы бет', about: 'Биз жөнүндө', contact: 'Байланыш', login: 'Кирүү', register: 'Катталуу' },
};

export default function MobileNavigationDrawer({ isOpen, languages, onClose }) {
  const { lang: currentLang, changeLanguage } = useLanguage();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const labels = LABELS[currentLang] || LABELS.RU;

  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex justify-end">
      {}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      {}
      <aside
        onClick={(e) => e.stopPropagation()} 
        className="relative flex h-screen w-[90%] max-w-[320px] flex-col border-l border-[#1f1f1f] bg-[#0a0a0a] px-6 py-8 shadow-2xl translate-x-0 transition-transform duration-300"
      >
        <header className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-xl font-black text-white">{labels.menu}</h2>
            <p className="text-[11px] font-semibold text-[#8d8d98] uppercase tracking-wider">{labels.subtitle}</p>
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-[#00f0ff] transition-colors">
            <X size={24} />
          </button>
        </header>

        {}
        <div className="flex w-full mb-8 rounded-full border border-[#202020] bg-[#151515] p-1">
          {languages.map((l) => (
            <button key={l} onClick={() => changeLanguage(l)} className={`flex-1 rounded-full py-1.5 text-xs font-bold transition ${currentLang === l ? 'bg-[#00f0ff] text-black' : 'text-white'}`}>
              {l}
            </button>
          ))}
        </div>

        {}
        <div className="flex flex-col gap-6">
          <MenuSection title={labels.search}>
            <form onSubmit={(e) => { e.preventDefault(); navigate(`/search?q=${query}`); onClose(); }}>
              <div className="flex h-[45px] items-center gap-3 rounded-[12px] border border-[#242424] bg-[#161616] px-4">
                <Search size={18} className="text-[#00f0ff]" />
                <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={labels.searchPlaceholder} className="w-full bg-transparent text-sm text-white focus:outline-none" />
              </div>
            </form>
          </MenuSection>

          <MenuSection title={labels.profile}>
            <Card>
              <SimpleLink to="/login" Icon={LogIn} label={labels.login} onClick={onClose} />
              <SimpleLink to="/register" Icon={UserPlus} label={labels.register} onClick={onClose} />
            </Card>
          </MenuSection>

          <MenuSection title={labels.navigation}>
            <Card>
              <DrawerLink to="/" Icon={Home} label={labels.home} onClick={onClose} />
              <DrawerLink to="/about" Icon={Info} label={labels.about} onClick={onClose} />
              <DrawerLink to="/contact" Icon={Phone} label={labels.contact} onClick={onClose} />
            </Card>
          </MenuSection>
        </div>
      </aside>
    </div>,
    document.body
  );
}

function MenuSection({ title, children }) {
  return (
    <section className="flex flex-col gap-3">
      <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-[#555]">{title}</h3>
      {children}
    </section>
  );
}

function Card({ children }) {
  return <div className="rounded-[16px] border border-[#242424] bg-[#121212] overflow-hidden">{children}</div>;
}

function SimpleLink({ to, Icon, label, onClick }) {
  return (
    <Link to={to} onClick={onClick} className="flex items-center gap-3 px-4 py-3.5 text-sm font-bold text-white hover:bg-[#1a1a1a] transition-colors">
      <Icon size={18} className="text-[#00f0ff]" /> {label}
    </Link>
  );
}

function DrawerLink({ to, Icon, label, onClick }) {
  return (
    <Link to={to} onClick={onClick} className="flex items-center justify-between px-4 py-3.5 text-sm font-bold text-white border-b border-[#1a1a1a] last:border-0 hover:bg-[#1a1a1a] transition-colors">
      <div className="flex items-center gap-3">
        <Icon size={18} className="text-[#00f0ff]" /> {label}
      </div>
      <ChevronRight size={18} className="text-[#444]" />
    </Link>
  );
}