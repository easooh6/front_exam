import { memo } from 'react'
import { Link } from 'react-router-dom'
import { usePreferences } from '../../context/PreferencesContext.jsx'
import { getIconUrl } from '../../utils/cities.jsx'
import styles from './CityCard.module.css'

const ICON_SIZE_PX = 64
const FAVORITE_SYMBOL = '♥'

function getFavoriteLabel(name, isFavorite) {
  if (isFavorite) return `Убрать ${name} из избранного`
  return `Добавить ${name} в избранное`
}

function CityCard({ city, isFavorite, onToggleFavorite }) {
  const { formatTemp } = usePreferences()
  const { id, name, country, weather } = city

  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <h2 className={styles.name}>
          <Link className={styles.link} to={`/cities/${id}`}>
            {name}
          </Link>
        </h2>
        <button
          className={styles.favorite}
          type="button"
          aria-pressed={isFavorite}
          aria-label={getFavoriteLabel(name, isFavorite)}
          onClick={() => onToggleFavorite(id)}
        >
          {FAVORITE_SYMBOL}
        </button>
      </div>
      <p className={styles.country}>{country}</p>
      <div className={styles.weather}>
        <img src={getIconUrl(weather.icon)} alt={weather.description} width={ICON_SIZE_PX} height={ICON_SIZE_PX} />
        <p className={styles.temperature}>{formatTemp(weather.temperature)}</p>
      </div>
    </article>
  )
}

export default memo(CityCard)
