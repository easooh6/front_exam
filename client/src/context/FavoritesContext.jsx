import { createContext, useCallback, useContext, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage.jsx'

const CUSTOM_ID_PREFIX = 'custom'
const FAVORITES_KEY = 'favorites'
const CUSTOM_CITIES_KEY = 'customCities'

const FavoritesContext = createContext(null)

function createCustomCityId({ city, country }) {
  const slug = city.trim().toLowerCase().replace(/\s+/g, '-')
  return `${CUSTOM_ID_PREFIX}-${slug}-${country.trim().toLowerCase()}`
}

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useLocalStorage(FAVORITES_KEY, [])
  const [customCities, setCustomCities] = useLocalStorage(CUSTOM_CITIES_KEY, [])

  const isFavorite = useCallback((id) => favorites.includes(id), [favorites])

  const toggleFavorite = useCallback(
    (id) => {
      setFavorites((previous) =>
        previous.includes(id) ? previous.filter((favoriteId) => favoriteId !== id) : [...previous, id],
      )
    },
    [setFavorites],
  )

  const clearFavorites = useCallback(() => setFavorites([]), [setFavorites])

  const addCustomCity = useCallback(
    (data) => {
      const customCity = { id: createCustomCityId(data), city: data.city, country: data.country, note: data.note ?? '' }
      setCustomCities((previous) => [...previous.filter((item) => item.id !== customCity.id), customCity])
    },
    [setCustomCities],
  )

  const removeCustomCity = useCallback(
    (id) => setCustomCities((previous) => previous.filter((item) => item.id !== id)),
    [setCustomCities],
  )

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
