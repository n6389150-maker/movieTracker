import { useMemo, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import { getBackdropUrl } from '../api/tmdb'
import { translations } from '../utils/translations'
import { useLanguage } from '../context/LanguageContext'

const HeroBanner = ({ movies = [] }) => {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const { lang } = useLanguage()
  const t = translations[lang] || translations.RU

  const backdropPath = useMemo(() => {
    return movies.find((movie) => movie.backdrop_path)?.backdrop_path
  }, [movies])

  const handleSearch = (event) => {
    event.preventDefault()
    const trimmedQuery = query.trim()
    if (!trimmedQuery) return
    navigate(`/search?q=${encodeURIComponent(trimmedQuery)}`)
  }

  return (
    <section
      className="relative isolate min-h-[430px] overflow-hidden bg-slate-950 sm:min-h-[520px] lg:min-h-[590px]"
      style={{
        backgroundImage: `url(${getBackdropUrl(backdropPath)})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-[#04234b]/95 via-[#076e8f]/75 to-[#10b7c7]/45" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-black/20" />

      <div className="relative z-10 mx-auto flex min-h-[430px] max-w-[1680px] flex-col justify-center px-4 py-16 sm:min-h-[520px] sm:px-6 lg:min-h-[590px] lg:px-12 2xl:px-20">
        <div className="max-w-5xl">
          <h1 className="text-4xl font-black leading-tight text-white sm:text-6xl lg:text-7xl">
            {t.heroWelcome}
          </h1>
          <p className="mt-4 max-w-4xl text-xl font-semibold leading-snug text-white sm:text-3xl lg:text-4xl">
            {t.heroSubtitle}
          </p>

          <form
            onSubmit={handleSearch}
            className="relative mt-9 flex min-h-[58px] w-full max-w-5xl items-center rounded-full bg-white shadow-2xl shadow-cyan-950/30 sm:min-h-[64px]"
          >
            <Search className="ml-5 h-5 w-5 shrink-0 text-slate-500 sm:ml-7" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t.heroSearchPlaceholder}
              className="h-full min-w-0 flex-1 bg-transparent px-3 text-sm font-medium text-slate-900 outline-none placeholder:text-slate-500 sm:px-5 sm:text-lg"
            />
            <button
              type="submit"
              className="mr-1.5 inline-flex h-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 px-5 text-sm font-black text-white transition-all duration-300 hover:shadow-lg hover:shadow-cyan-400/40 sm:mr-2 sm:h-14 sm:px-8 sm:text-base"
            >
              {t.heroSearchButton}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default HeroBanner
