import React from 'react';
import { Film, Target, Shield, Code } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const translations = {
  EN: {
    heroTag: "About Project",
    heroTitle: "Your Ultimate",
    heroTitleHighlight: "Movie Tracker",
    heroSubtitle: "Welcome to a platform built for true cinema lovers. Discover, track, and save your favorite movies in one single click.",
    statMovies: "Movies & Shows",
    statUpdates: "24/7 Updates",
    statQuality: "100% Quality",
    statSource: "Official TMDB API",
    cardTitle1: "Huge Database",
    cardDesc1: "We utilize the advanced TMDB API to provide real-time details about the latest movies, ratings, reviews, and actor profiles.",
    cardTitle2: "Smart Search",
    cardDesc2: "Instant search capabilities, easy addition to favorites and cart, and a beautiful design responsive to any screen size.",
    cardTitle3: "Full Reliability",
    cardDesc3: "Your selections are securely stored and synced, ensuring fast access to your curated movie library whenever you need it.",
    founderRole: "FOUNDER & LEAD DEVELOPER",
    founderName: "Nurmukhamed",
    founderBio: "Nurmukhamed is the creator, visionary, and lead architect of Movie Tracker. Combining a deep passion for modern web technologies and cinematography, he designed this platform with a laser focus on lightning-fast speed, premium user interface, and zero compromise on convenience."
  },
  RU: {
    heroTag: "О проекте",
    heroTitle: "Ваш персональный",
    heroTitleHighlight: "Movie Tracker",
    heroSubtitle: "Добро пожаловать на платформу, созданную для истинных ценителей кинематографа. Находите, отслеживайте и сохраняйте любимые фильмы в один клик.",
    statMovies: "Фильмов и сериалов",
    statUpdates: "Обновление 24/7",
    statQuality: "100% Качество",
    statSource: "Лицензионный API",
    cardTitle1: "Огромная база",
    cardDesc1: "Мы используем передовое API от TMDB для предоставления актуальных данных о новинках кино, оценках, рецензиях и актерах.",
    cardTitle2: "Умный поиск",
    cardDesc2: "Мгновенный поиск, удобное добавление в избранное и корзину, а также красивый адаптивный интерфейс под любые устройства.",
    cardTitle3: "Надежность",
    cardDesc3: "Ваш выбор надежно хранится в вашей учетной записи, обеспечивая быстрый доступ к любимым фильмам в любое время.",
    founderRole: "ОСНОВАТЕЛЬ И ГЛАВНЫЙ РАЗРАБОТЧИК",
    founderName: "Нурмухамед",
    founderBio: "Нурмухамед является создателем, визионером и ведущим разработчиком проекта Movie Tracker. Объединив страсть к современным веб-технологиям и кинематографу, он разработал платформу с акцентом на высокую скорость работы, премиальный дизайн и бескомпромиссное удобство использования."
  },
  KG: {
    heroTag: "Долбоор жөнүндө",
    heroTitle: "Сиздин жеке",
    heroTitleHighlight: "Movie Tracker",
    heroSubtitle: "Чыныгы кино сүйүүчүлөрү үчүн түзүлгөн платформага кош келиңиз. Сүйүктүү тасмаларыңызды бир чыкылдатуу менен табыңыз, көзөмөлдөңүз жана сактаңыз.",
    statMovies: "Тасмалар жана сериалдар",
    statUpdates: "Жаңылануу 24/7",
    statQuality: "100% Сапат",
    statSource: "Расмий TMDB API",
    cardTitle1: "Ири маалымат базасы",
    cardDesc1: "Биз эң акыркы тасмалар, рейтингдер, сын-пикирлер жана актерлордун профилдери тууралуу маалыматтарды берүү үчүн TMDB расмий API-син колдонобуз.",
    cardTitle2: "Акылдуу издөө",
    cardDesc2: "Ыкчам издөө мүмкүнчүлүктөрү, тасмаларды сүйүктүүлөргө жана себетке оңой кошуу, ошондоо эле каалаган экранга ылайыкталган кооз дизайн.",
    cardTitle3: "Ишенимдүүлүк",
    cardDesc3: "Сиздин тандоолоруңуз коопсуз сакталып, каалаган убакта сүйүктүү тасмалар жыйнагыңызга тез кирүүнү камсыз кылат.",
    founderRole: "НЕГИЗДӨӨЧҮ СУ ЖАНА БАШКЫ ИШТЕП ЧЫГУУЧУСУ",
    founderName: "Нурмухамед",
    founderBio: "Нурмухамед — Movie Tracker долбоорунун түзүүчүсү, дем берүүчүсү жана башкы архитектору. Заманбап веб-технологияларга жана кинематографияга болгон чоң кызыгуусун бириктирип, ал бул платформаны чагылгандуу тез иштөөгө, премиум интерфейске жана колдонууга өтө ыңгайлуу кылып иштеп чыккан."
  }
};

export default function About() {
  const { lang } = useLanguage();
  const t = translations[lang] || translations.RU;

  return (
    <div className="bg-[#070b14] text-white min-h-screen py-16 px-6 font-sans">
      <div className="max-w-6xl mx-auto space-y-20">
        
        {/* Херо баннер */}
        <div className="text-center space-y-5 relative py-12">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 blur-3xl -z-10 rounded-full"></div>
          
          <span className="text-xs font-bold uppercase tracking-widest text-[#00f0ff] bg-[#00f0ff]/10 px-4 py-1.5 rounded-full border border-[#00f0ff]/20">
            {t.heroTag}
          </span>
          
          <h1 className="text-4xl md:text-6xl font-black tracking-tight mt-3 leading-tight">
            {t.heroTitle} <br className="md:hidden" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] via-cyan-400 to-blue-500">
              {t.heroTitleHighlight}
            </span>
          </h1>
          
          <p className="text-gray-400 max-w-2xl mx-auto text-base md:text-lg leading-relaxed mt-4">
            {t.heroSubtitle}
          </p>
        </div>

        {/* Статистика */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-slate-900/40 p-8 rounded-3xl border border-slate-800/80 backdrop-blur-sm shadow-xl">
          <div className="text-center">
            <h3 className="text-3xl md:text-4xl font-black text-[#00f0ff]">15,000+</h3>
            <p className="text-gray-400 text-xs md:text-sm mt-1">{t.statMovies}</p>
          </div>
          <div className="text-center border-l border-slate-800">
            <h3 className="text-3xl md:text-4xl font-black text-cyan-400">24/7</h3>
            <p className="text-gray-400 text-xs md:text-sm mt-1">{t.statUpdates}</p>
          </div>
          <div className="text-center border-l border-slate-800">
            <h3 className="text-3xl md:text-4xl font-black text-[#00f0ff]">100%</h3>
            <p className="text-gray-400 text-xs md:text-sm mt-1">{t.statQuality}</p>
          </div>
          <div className="text-center border-l border-slate-800">
            <h3 className="text-3xl md:text-4xl font-black text-blue-500">TMDB</h3>
            <p className="text-gray-400 text-xs md:text-sm mt-1">{t.statSource}</p>
          </div>
        </div>

        {/* Карточки ценностей */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-slate-900/30 p-8 rounded-2xl border border-slate-800/60 hover:border-[#00f0ff]/40 transition-all duration-300 group">
            <div className="w-12 h-12 rounded-xl bg-[#00f0ff]/10 flex items-center justify-center text-[#00f0ff] mb-6 group-hover:scale-110 transition-transform">
              <Film size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">{t.cardTitle1}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{t.cardDesc1}</p>
          </div>

          <div className="bg-slate-900/30 p-8 rounded-2xl border border-slate-800/60 hover:border-[#00f0ff]/40 transition-all duration-300 group">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-6 group-hover:scale-110 transition-transform">
              <Target size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">{t.cardTitle2}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{t.cardDesc2}</p>
          </div>

          <div className="bg-slate-900/30 p-8 rounded-2xl border border-slate-800/60 hover:border-[#00f0ff]/40 transition-all duration-300 group">
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 mb-6 group-hover:scale-110 transition-transform">
              <Shield size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">{t.cardTitle3}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{t.cardDesc3}</p>
          </div>
        </div>

        {/* Секция про Основателя (Нурмухамед) */}
        <div className="bg-gradient-to-br from-slate-900/90 via-[#0a0e1a] to-slate-900/90 p-8 md:p-12 rounded-3xl border border-slate-800/90 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#00f0ff]/5 rounded-full blur-3xl -z-10"></div>
          
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            
            <div className="w-28 h-28 md:w-36 md:h-36 rounded-full bg-gradient-to-tr from-[#00f0ff] to-blue-600 p-1 flex items-center justify-center shadow-lg shadow-[#00f0ff]/20">
              <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center">
                <Code size={48} className="text-[#00f0ff]" />
              </div>
            </div>

            <div className="flex-1 text-center md:text-left space-y-4">
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-widest text-[#00f0ff]">
                  {t.founderRole}
                </span>
                <h2 className="text-3xl md:text-4xl font-black tracking-tight text-white mt-1">
                  {t.founderName}
                </h2>
              </div>
              
              <p className="text-gray-400 text-sm md:text-base leading-relaxed max-w-xl">
                {t.founderBio}
              </p>
              
              <div className="flex flex-wrap justify-center md:justify-start gap-2.5 pt-2">
                <span className="px-3 py-1 bg-slate-800/80 text-gray-300 text-xs rounded-lg border border-slate-700/60">
                  React
                </span>
                <span className="px-3 py-1 bg-slate-800/80 text-gray-300 text-xs rounded-lg border border-slate-700/60">
                  Tailwind CSS
                </span>
                <span className="px-3 py-1 bg-slate-800/80 text-gray-300 text-xs rounded-lg border border-slate-700/60">
                  Firebase
                </span>
                <span className="px-3 py-1 bg-slate-800/80 text-gray-300 text-xs rounded-lg border border-slate-700/60">
                  TMDB API
                </span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
