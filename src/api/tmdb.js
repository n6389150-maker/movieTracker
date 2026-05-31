import axios from 'axios'

const API_KEY = 'b8a1e05026b37d36d6fed1e6a132a7cd'
const BASE_URL = 'https://api.themoviedb.org/3'
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500'
const BACKDROP_BASE_URL = 'https://image.tmdb.org/t/p/original'

const client = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
  },
})

const LANGUAGE_CODE_MAP = {
  EN: 'en-US',
  RU: 'ru-RU',
  KG: 'ky',
}

const getPreferredLanguage = () => {
  if (typeof window === 'undefined') {
    return 'en-US'
  }

  const storedLang = localStorage.getItem('lang')
  return LANGUAGE_CODE_MAP[storedLang] || 'en-US'
}

const attachPrice = (movie) => ({
  ...movie,
  price: 14.99,
})

export const getTrendingMovies = async (language = getPreferredLanguage()) => {
  const response = await client.get('/trending/movie/week', {
    params: { language },
  })
  return response.data.results.map(attachPrice)
}

export const searchMovies = async (query, language = getPreferredLanguage()) => {
  const response = await client.get('/search/movie', {
    params: {
      query,
      language,
    },
  })
  return response.data.results.map(attachPrice)
}

export const getMovieDetails = async (movieId, language = getPreferredLanguage()) => {
  try {
    const response = await client.get(`/movie/${movieId}`, {
      params: { language },
    })

    const movie = response.data
    if (language !== 'en-US' && (!movie.overview || movie.overview.trim() === '')) {
      const fallbackResponse = await client.get(`/movie/${movieId}`, {
        params: { language: 'en-US' },
      })
      return fallbackResponse.data
    }

    return movie
  } catch (error) {
    if (language !== 'en-US') {
      const fallbackResponse = await client.get(`/movie/${movieId}`, {
        params: { language: 'en-US' },
      })
      return fallbackResponse.data
    }
    throw error
  }
}

export const getPosterUrl = (path) =>
  path ? `${IMAGE_BASE_URL}${path}` : '/placeholder-poster.png'

export const getBackdropUrl = (path) =>
  path ? `${BACKDROP_BASE_URL}${path}` : 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1800&q=80'
