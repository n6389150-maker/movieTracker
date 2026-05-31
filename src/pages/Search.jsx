import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { searchMovies } from '../api/tmdb'
import MovieCard from '../components/MovieCard'

const Search = () => {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') || ''
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!query) {
      setMovies([])
      return
    }

    const fetchResults = async () => {
      setLoading(true)
      setError('')
      try {
        const results = await searchMovies(query)
        setMovies(results)
      } catch (err) {
        setError('Unable to perform search. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchResults()
  }, [query])

  return (
    <main className="mx-auto max-w-[1680px] px-4 py-8 sm:px-6 lg:px-12 2xl:px-20">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold text-slate-100">Search Results</h1>
        <p className="text-sm text-slate-400">Showing results for&nbsp;<span className="font-medium text-slate-100">{query}</span></p>
      </div>

      {loading ? (
        <div className="mt-8 text-center text-slate-400">Searching movies…</div>
      ) : error ? (
        <div className="mt-8 rounded-xl bg-rose-950/80 p-6 text-center text-rose-200">{error}</div>
      ) : movies.length > 0 ? (
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5 2xl:grid-cols-6">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-xl border border-white/10 bg-[#0a0a0a] p-8 text-center text-slate-400">
          No results found. Try another movie title.
        </div>
      )}
    </main>
  )
}

export default Search
