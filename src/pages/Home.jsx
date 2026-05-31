import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { getTrendingMovies } from '../api/tmdb'
import HeroBanner from '../components/HeroBanner'
import MovieCard from '../components/MovieCard'
import { translations } from '../utils/translations'
import { useLanguage } from '../context/LanguageContext'

const Home = () => {
  const { t } = useTranslation()
  const { lang } = useLanguage()
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const tSite = translations[lang] || translations.RU

  useEffect(() => {
    const loadMovies = async () => {
      try {
        const data = await getTrendingMovies(lang)
        setMovies(data)
      } catch (err) {
        setError(t('home.error'))
      } finally {
        setLoading(false)
      }
    }
    loadMovies()
  }, [t, lang])

  return (
    <>
      <HeroBanner movies={movies} />

      <main className="mx-auto max-w-[1680px] px-4 py-8 sm:px-6 lg:px-12 2xl:px-20">
        <section className="flex flex-col gap-8">
          <div>
            <h1 className="text-3xl font-semibold text-slate-100 sm:text-4xl">{tSite.trendingTitle}</h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-400">{tSite.trendingSubtitle}</p>
          </div>
        </section>

        {loading ? (
          <div className="mt-12 text-center text-slate-400">{t('home.loading')}</div>
        ) : error ? (
          <div className="mt-12 rounded-xl bg-rose-950/80 p-6 text-center text-rose-200">{error}</div>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5 2xl:grid-cols-6">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </main>
    </>
  )
}

export default Home
