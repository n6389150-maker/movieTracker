export const generateMoviePrice = (movieId) => {
  const seed = Number(String(movieId || 1).replace(/\D/g, '').slice(-6)) || 1
  const price = 12 + ((seed * 9301 + 49297) % 4300) / 100
  return Number(Math.min(55, price).toFixed(2))
}

export const generateOriginalPrice = (currentPrice, movieId) => {
  const seed = Number(String(movieId || 1).replace(/\D/g, '').slice(-6)) || 1
  const markupPercent = 15 + ((seed * 233 + 71) % 16)
  return Number((currentPrice * (1 + markupPercent / 100)).toFixed(2))
}
