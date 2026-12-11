import { createContext, useCallback, useContext, useMemo, useState } from 'react'

const CUSTOM_ID_PREFIX = 'custom'

const FavoritesContext = createContext(null)

function createCustomCityId({ city, country }) {
  const slug = city.trim().toLowerCase().replace(/\s+/g, '-')
  return `${CUSTOM_ID_PREFIX}-${slug}-${country.trim().toLowerCase()}`
}

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([])
  const [customCities, setCustomCities] = useState([])

  const isFavorite = useCallback((id) => favorites.includes(id), [favorites])

  const toggleFavorite = useCallback((id) => {
    setFavorites((previous) =>
      previous.includes(id) ? previous.filter((favoriteId) => favoriteId !== id) : [...previous, id],
    )
  }, [])

  const clearFavorites = useCallback(() => setFavorites([]), [])

  const addCustomCity = useCallback((data) => {
    const customCity = { id: createCustomCityId(data), city: data.city, country: data.country, note: data.note ?? '' }
    setCustomCities((previous) => [...previous.filter((item) => item.id !== customCity.id), customCity])
  }, [])

  const removeCustomCity = useCallback((id) => {
    setCustomCities((previous) => previous.filter((item) => item.id !== id))
  }, [])

  const value = useMemo(
    () => ({
      favorites,
      isFavorite,
      toggleFavorite,
      clearFavorites,
      customCities,
      addCustomCity,
      removeCustomCity,
    }),
    [favorites, isFavorite, toggleFavorite, clearFavorites, customCities, addCustomCity, removeCustomCity],
  )

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}

export function useFavorites() {
  const context = useContext(FavoritesContext)
  if (!context) throw new Error('useFavorites must be used inside FavoritesProvider')
  return context
}
