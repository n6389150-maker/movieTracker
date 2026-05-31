import { useFavorites } from '../context/FavoritesContext'
import MovieCard from '../components/MovieCard'

const Favorites = () => {
  const { favorites } = useFavorites()

  return (
    <main className="mx-auto max-w-[1680px] px-4 py-8 sm:px-6 lg:px-12 2xl:px-20">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold text-slate-100">Favorites</h1>
        <p className="max-w-2xl text-sm text-slate-400">
          Your saved favorites will appear here. Use a later app enhancement to add favorites from movie details.
        </p>
      </div>

      {favorites.length === 0 ? (
        <div className="mt-8 rounded-xl border border-white/10 bg-[#0a0a0a] p-8 text-center text-slate-400">
          No favorites yet. Search for movies and save your top picks.
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5 2xl:grid-cols-6">
          {favorites.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </main>
  )
}

export default Favorites
