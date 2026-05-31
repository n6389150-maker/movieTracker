import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate, useParams } from 'react-router-dom'
import { getMovieDetails, getPosterUrl } from '../api/tmdb'
import { useCart } from '../context/CartContext'
import { generateMoviePrice } from '../utils/moviePricing'
import { translations } from '../utils/translations'
import { useLanguage } from '../context/LanguageContext'

const MovieDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { lang } = useLanguage()
  const translate = translations[lang] || translations.RU
  const { cartItems, addToCart } = useCart()
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const apiLang = lang === 'KG' ? 'ky' : lang === 'RU' ? 'ru-RU' : 'en-US'

    const loadMovie = async () => {
      try {
        const data = await getMovieDetails(id, apiLang)
        setMovie(data)
      } catch {
        setError('Unable to load the selected movie.')
      } finally {
        setLoading(false)
      }
    }

    loadMovie()
  }, [id, lang])

  if (loading) {
    return <div className="mx-auto max-w-7xl px-4 py-8 text-slate-400">Loading details…</div>
  }

  if (error || !movie) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 text-rose-200">{error || 'Movie not found.'}</div>
    )
  }

  const price = generateMoviePrice(movie.id)
  const isInCart = cartItems.some((item) => item.id === movie.id)
  const pricedMovie = {
    ...movie,
    price,
  }

  const handleAddToCart = (event) => {
    event.stopPropagation()
    event.preventDefault()

    if (isInCart) return
    addToCart(pricedMovie).catch((error) => {
      console.error('Failed to add movie to cart:', error)
    })
  }

  const handleBuyNow = (event) => {
    event.stopPropagation()
    event.preventDefault()

    if (!isInCart) {
      addToCart(pricedMovie).catch((error) => {
        console.error('Failed to add movie to cart:', error)
      })
    }

    navigate('/cart')
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="grid gap-8 lg:grid-cols-[360px_1fr]">
        <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0a0a0a] shadow-xl shadow-slate-950/20">
          <img
            src={getPosterUrl(movie.poster_path)}
            alt={movie.title}
            className="h-full w-full object-cover"
          />
        </div>
        <section className="space-y-6">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">{movie.status}</p>
            <h1 className="mt-2 text-4xl font-semibold text-slate-100">{movie.title}</h1>
            <p className="mt-3 text-sm text-slate-400">{movie.tagline}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-[#0f0f0f]/90 p-5">
              <h2 className="text-sm font-semibold text-slate-100">{translate.labelReleaseDate}</h2>
              <p className="mt-2 text-sm text-slate-400">{movie.release_date}</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#0f0f0f]/90 p-5">
              <h2 className="text-sm font-semibold text-slate-100">{translate.labelRuntime}</h2>
              <p className="mt-2 text-sm text-slate-400">{movie.runtime} {translate.minutesSuffix}</p>
            </div>
          </div>

          <div className="space-y-3 rounded-xl border border-white/10 bg-[#0f0f0f]/90 p-6">
            <h2 className="text-xl font-semibold text-slate-100">{translate.labelOverview}</h2>
            <p className="text-sm leading-7 text-slate-400">{movie.overview}</p>
            <div className="flex flex-col gap-3 pt-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={isInCart}
                className={`inline-flex items-center justify-center rounded-xl border px-6 py-3 text-sm font-bold transition-all ${
                  isInCart
                    ? 'cursor-not-allowed border-slate-800 bg-slate-900 text-slate-500'
                    : 'border-cyan-400/40 bg-slate-950/70 text-cyan-200 hover:border-cyan-300 hover:bg-cyan-400/10 hover:text-white'
                }`}
              >
                {isInCart ? translate.btnInCart : translate.btnAddToCart}
              </button>

              <button
                type="button"
                onClick={handleBuyNow}
                className="inline-flex items-center justify-center rounded-xl bg-[#00f0ff] px-8 py-3 text-sm font-bold text-black shadow-lg shadow-cyan-400/20 transition-all hover:scale-105 hover:bg-cyan-200"
              >
                {translate.btnBuyNow}
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

export default MovieDetails
