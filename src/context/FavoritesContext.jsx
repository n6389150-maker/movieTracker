import { createContext, useCallback, useContext, useEffect, useState } from 'react'

const FavoritesContext = createContext()
const FAVORITES_STORAGE_KEY = 'movieTrackerFavorites'

const loadFavoritesFromStorage = () => {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY)
    const favorites = raw ? JSON.parse(raw) : []
    return Array.isArray(favorites) ? favorites : []
  } catch {
    return []
  }
}

const saveFavoritesToStorage = (items) => {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(items))
}

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([])

  useEffect(() => {
    setFavorites(loadFavoritesFromStorage())

    const handleStorage = () => {
      setFavorites(loadFavoritesFromStorage())
    }

    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  const persistFavorites = useCallback((items) => {
    setFavorites(items)
    saveFavoritesToStorage(items)
  }, [])

  const isFavorite = useCallback(
    (movieId) => favorites.some((item) => item.id === movieId),
    [favorites],
  )

  const addToFavorites = useCallback(
    (movie) => {
      setFavorites((current) => {
        if (current.some((item) => item.id === movie.id)) return current
        const next = [...current, movie]
        saveFavoritesToStorage(next)
        return next
      })
    },
    [],
  )

  const removeFromFavorites = useCallback(
    (movieId) => {
      setFavorites((current) => {
        const next = current.filter((item) => item.id !== movieId)
        saveFavoritesToStorage(next)
        return next
      })
    },
    [],
  )

  const toggleFavorite = useCallback(
    (movie) => {
      setFavorites((current) => {
        const exists = current.some((item) => item.id === movie.id)
        const next = exists ? current.filter((item) => item.id !== movie.id) : [...current, movie]
        saveFavoritesToStorage(next)
        return next
      })
    },
    [],
  )

  const favoritesCount = favorites.length

  return (
    <FavoritesContext.Provider
      value={{ favorites, favoritesCount, isFavorite, addToFavorites, removeFromFavorites, toggleFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  )
}

export const useFavorites = () => useContext(FavoritesContext)
