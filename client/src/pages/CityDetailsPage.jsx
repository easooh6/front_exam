import { useCallback, useId } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getCity } from '../api/weatherApi.jsx'
import FavoriteButton from '../components/cities/FavoriteButton.jsx'
import ForecastList from '../components/cities/ForecastList.jsx'
import WeatherStats from '../components/cities/WeatherStats.jsx'
import StatusView from '../components/status/StatusView.jsx'
import { useFavorites } from '../context/FavoritesContext.jsx'
import { usePreferences } from '../context/PreferencesContext.jsx'
import { useFetch } from '../hooks/useFetch.jsx'
import { getIconUrl } from '../utils/cities.jsx'
import styles from './CityDetailsPage.module.css'

const NOT_FOUND_STATUS = 404
const ICON_SIZE_PX = 100

function CityDetails({ city }) {
  const { formatTemp } = usePreferences()
  const { isFavorite, toggleFavorite } = useFavorites()
  const forecastHeadingId = useId()
  const { id, name, country, weather, forecast } = city

  return (
    <article className={styles.details}>
      <div className={styles.header}>
        <h1 className={styles.name}>{name}</h1>
        <FavoriteButton cityId={id} name={name} isFavorite={isFavorite(id)} onToggleFavorite={toggleFavorite} />
      </div>
      <p className={styles.country}>{country}</p>
      <div className={styles.overview}>
        <div className={styles.current}>
          <img src={getIconUrl(weather.icon)} alt={weather.description} width={ICON_SIZE_PX} height={ICON_SIZE_PX} />
          <p className={styles.temperature}>{formatTemp(weather.temperature)}</p>
        </div>
        <WeatherStats humidity={weather.humidity} pressure={weather.pressure} />
      </div>
      <section aria-labelledby={forecastHeadingId}>
        <h2 id={forecastHeadingId}>Прогноз на 5 дней</h2>
        <ForecastList forecast={forecast} />
      </section>
    </article>
  )
}

export default function CityDetailsPage() {
  const { id } = useParams()
  const loadCity = useCallback((signal) => getCity(id, { signal }), [id])
  const { data: city, loading, error, reload } = useFetch(loadCity)
  const isNotFound = error?.status === NOT_FOUND_STATUS

  return (
    <>
      {isNotFound ? (
        <h1>Город не найден</h1>
      ) : (
        <StatusView loading={loading} error={error} onRetry={reload}>
          {() => <CityDetails city={city} />}
        </StatusView>
      )}
      <p>
        <Link className={styles.back} to="/cities">
          ← Ко всем городам
        </Link>
      </p>
    </>
  )
}
