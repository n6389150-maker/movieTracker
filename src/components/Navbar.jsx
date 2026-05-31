import { memo, useCallback, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Heart, Menu, Shield, ShoppingCart, User } from 'lucide-react';
import { translations } from '../utils/translations';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import MobileNavigationDrawer from './MobileNavigationDrawer';

const LANGUAGES = ['EN', 'RU', 'KG'];
const DRAWER_EXIT_MS = 180;

const ICON_LINKS = [
  { to: '/admin', label: 'Admin', Icon: Shield },
  { to: '/favorites', label: 'Favorites', Icon: Heart },
  { to: '/cart', label: 'Cart', Icon: ShoppingCart },
  { to: '/profile', label: 'Profile', Icon: User },
];

const HeaderBrand = memo(function HeaderBrand() {
  return (
    <Link to="/" className="flex shrink-0 items-center gap-2" aria-label="Movie Tracker home">
      <span className="text-xl font-black tracking-widest text-white">
        MOVIE<span className="text-[#00f0ff]">TRACKER</span>
      </span>
    </Link>
  );
});

const MobileHeaderActions = memo(function MobileHeaderActions({ onOpenMenu }) {
  return (
    <div className="flex items-center gap-3 md:hidden">
      <HeaderIconLink to="/favorites" label="Favorites" Icon={Heart} />
      <HeaderIconLink to="/cart" label="Cart" Icon={ShoppingCart} />
      <button
        type="button"
        onClick={onOpenMenu}
        className="grid h-9 w-9 place-items-center rounded-full text-gray-300 transition duration-200 hover:bg-slate-800/60 hover:text-[#00f0ff] focus:outline-none focus:ring-2 focus:ring-[#00f0ff]/70"
        aria-label="Open menu"
        aria-haspopup="dialog"
      >
        <Menu size={22} />
      </button>
    </div>
  );
});

const HeaderIconLink = memo(function HeaderIconLink({ to, label, Icon }) {
  return (
    <Link
      to={to}
      className="grid h-9 w-9 place-items-center rounded-full text-gray-300 transition duration-200 hover:bg-slate-800/60 hover:text-[#00f0ff] focus:outline-none focus:ring-2 focus:ring-[#00f0ff]/70"
      aria-label={label}
    >
      <Icon size={20} />
    </Link>
  );
});

function DesktopNavigation() {
  const { pathname } = useLocation();
  const { lang: currentLang, changeLanguage } = useLanguage();
  const t = translations[currentLang] || translations.RU;

  const navItems = useMemo(
    () => [
      { to: '/', label: t.navHome },
      { to: '/about', label: t.navAbout },
      { to: '/contact', label: t.navContact },
    ],
    [t.navAbout, t.navContact, t.navHome],
  );

  return (
    <div className="hidden items-center gap-6 md:flex">
      <div className="flex items-center gap-8">
        {navItems.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className={`text-sm font-medium tracking-wide transition-colors duration-200 ${
              pathname === item.to ? 'text-[#00f0ff]' : 'text-gray-300 hover:text-white'
            }`}
          >
            {item.label}
          </Link>
        ))}
      </div>

      <div className="flex items-center rounded-full border border-slate-800/70 bg-slate-950 p-1 shadow-inner">
        {LANGUAGES.map((language) => (
          <button
            key={language}
            type="button"
            onClick={() => changeLanguage(language)}
            className={`rounded-full px-3 py-1.5 text-[11px] font-bold tracking-wider transition duration-200 ${
              currentLang === language
                ? 'bg-[#00f0ff] text-black shadow-lg shadow-[#00f0ff]/20'
                : 'bg-transparent text-gray-400 hover:text-white'
            }`}
            aria-pressed={currentLang === language}
          >
            {language}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-4">
        {ICON_LINKS.map((item) => (
          <HeaderIconLink key={item.to} {...item} />
        ))}
      </div>
    </div>
  );
}

export default function Navbar() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isDrawerMounted, setIsDrawerMounted] = useState(false);
  const closeTimerRef = useRef(null);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const openDrawer = useCallback(() => {
    window.clearTimeout(closeTimerRef.current);
    setIsDrawerMounted(true);
    window.requestAnimationFrame(() => setIsDrawerOpen(true));
  }, []);

  const closeDrawer = useCallback(() => {
    setIsDrawerOpen(false);
    window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => setIsDrawerMounted(false), DRAWER_EXIT_MS);
  }, []);

  const handleLogout = useCallback(async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout error:', error);
    }

    closeDrawer();
    navigate('/');
  }, [closeDrawer, logout, navigate]);

  return (
    <>
      <nav className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#070b14] px-6 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <HeaderBrand />
          <MobileHeaderActions onOpenMenu={openDrawer} />
          <DesktopNavigation />
        </div>
      </nav>

      {isDrawerMounted && (
        <MobileNavigationDrawer
          isOpen={isDrawerOpen}
          user={user}
          languages={LANGUAGES}
          onClose={closeDrawer}
          onLogout={handleLogout}
        />
      )}
    </>
  );
}
