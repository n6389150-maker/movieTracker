import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Heart, ShoppingCart, Star } from 'lucide-react'
import { getPosterUrl } from '../api/tmdb'
import { useCart } from '../context/CartContext'
import { useFavorites } from '../context/FavoritesContext'
import { generateMoviePrice, generateOriginalPrice } from '../utils/moviePricing'
import { translations } from '../utils/translations'
import { useLanguage } from '../context/LanguageContext'

const MovieCard = ({ movie }) => {
  const { t } = useTranslation()
  const { lang } = useLanguage()
  const translate = translations[lang] || translations.RU
  const navigate = useNavigate()
  const { cartItems, addToCart } = useCart()
  const { isFavorite, toggleFavorite } = useFavorites()
  const isFavoriteMovie = isFavorite(movie.id)
  const isInCart = cartItems.some((item) => item.id === movie.id)
  const title = movie.title || movie.name || 'Untitled'
  const year = movie.release_date?.slice(0, 4) || movie.first_air_date?.slice(0, 4) || 'N/A'
  const price = generateMoviePrice(movie.id)
  const originalPrice = generateOriginalPrice(price, movie.id)
  const filledStars = Math.round((movie.vote_average || 0) / 2)
  const voteCount = movie.vote_count || 0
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
    <article className="group flex h-full w-full flex-col rounded-2xl border border-white/10 bg-[#0b1018] p-2 shadow-xl shadow-black/25 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:shadow-cyan-400/10 sm:p-3">
      <div className="relative overflow-hidden rounded-xl bg-slate-900">
        <Link to={`/movie/${movie.id}`} className="block aspect-[2/3] overflow-hidden rounded-xl">
          <img
            src={getPosterUrl(movie.poster_path)}
            alt={title}
            className="h-full w-full object-cover transition-all duration-300 group-hover:scale-105"
          />
        </Link>

        <span className="absolute left-2 top-2 rounded-full bg-cyan-400 px-2.5 py-1 text-[11px] font-black text-black shadow-lg shadow-cyan-400/20">
          -{Math.round(((originalPrice - price) / originalPrice) * 100)}%
        </span>

        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation()
            event.preventDefault()
            toggleFavorite(pricedMovie)
          }}
          className={`absolute right-3 top-3 z-50 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/50 p-2 text-white transition-all duration-300 hover:bg-black/70 ${
            isFavoriteMovie ? 'text-rose-400' : 'text-slate-100'
          }`}
          aria-label={isFavoriteMovie ? t('movie.removeFavorite') : t('movie.addFavorite')}
        >
          <Heart className="h-5 w-5" fill={isFavoriteMovie ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-3 px-1 pb-1 pt-4">
        <div>
          <h3 className="line-clamp-1 text-sm font-bold leading-snug text-white sm:text-base">{title}</h3>
          <p className="mt-1 text-xs font-medium text-slate-500">{year}</p>
        </div>

        <div className="flex items-center gap-1.5">
          <div className="flex shrink-0 items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star
                key={index}
                className={`h-3.5 w-3.5 ${
                  index < filledStars ? 'fill-cyan-400 text-cyan-400' : 'fill-slate-700 text-slate-700'
                }`}
              />
            ))}
          </div>
          <span className="truncate text-xs font-medium text-slate-500">({voteCount})</span>
        </div>

        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <span className="text-lg font-black text-cyan-400">${price.toFixed(2)}</span>
          <span className="text-sm font-semibold text-slate-500 line-through">${originalPrice.toFixed(2)}</span>
        </div>

        <div className="mt-auto flex items-center gap-2">
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={isInCart}
            className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border text-sm font-black transition-all duration-300 ${
              isInCart
                ? 'cursor-not-allowed border-slate-800 bg-slate-800 text-slate-500'
                : 'border-cyan-400/30 bg-cyan-400/10 text-cyan-300 hover:border-cyan-300 hover:bg-cyan-400/20 hover:text-cyan-100'
            }`}
            aria-label={isInCart ? translate.btnInCart : translate.btnAddToCart}
            title={isInCart ? translate.btnInCart : translate.btnAddToCart}
          >
            <ShoppingCart className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={handleBuyNow}
            className="inline-flex h-11 min-w-0 flex-1 items-center justify-center rounded-xl bg-[#00f0ff] px-3 text-sm font-black text-black shadow-lg shadow-cyan-400/20 transition-all duration-300 hover:scale-[1.02] hover:bg-cyan-200 hover:shadow-cyan-300/40 focus:outline-none focus:ring-2 focus:ring-cyan-300/60 focus:ring-offset-2 focus:ring-offset-[#0b1018]"
          >
            <span className="truncate">{translate.btnBuyNow}</span>
          </button>
        </div>
      </div>
    </article>
  )
}

export default MovieCard
