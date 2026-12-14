import { getCities } from '../../api/weatherApi.jsx'
import { useFavorites } from '../../context/FavoritesContext.jsx'
import { useFetch } from '../../hooks/useFetch.jsx'
import CityList from '../cities/CityList.jsx'
import StatusView from '../status/StatusView.jsx'

const loadCities = (signal) => getCities({ signal })

export default function FavoriteCities({ limit }) {
  const { favorites, isFavorite, toggleFavorite } = useFavorites()
  const { data, loading, error, reload } = useFetch(loadCities)
  const cities = (data ?? []).filter((city) => isFavorite(city.id)).slice(0, limit ?? favorites.length)

  return (
    <StatusView loading={loading} error={error} isEmpty={cities.length === 0} onRetry={reload}>
      {() => <CityList cities={cities} isFavorite={isFavorite} onToggleFavorite={toggleFavorite} />}
    </StatusView>
  )
}
