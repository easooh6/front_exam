import { memo } from 'react'
import { Link } from 'react-router-dom'
import { usePreferences } from '../../context/PreferencesContext.jsx'
import { getIconUrl } from '../../utils/cities.jsx'

function CityCard({ city, isFavorite, onToggleFavorite }) {
  const { formatTemp } = usePreferences()
  const { id, name, country, weather } = city

  return (
    <article>
      <h2>
        <Link to={`/cities/${id}`}>{name}</Link>
      </h2>
      <p>{country}</p>
      <img src={getIconUrl(weather.icon)} alt={weather.description} width="50" height="50" />
      <p>{formatTemp(weather.temperature)}</p>
      <button
        type="button"
        aria-pressed={isFavorite}
        aria-label={`Избранное: ${name}`}
        onClick={() => onToggleFavorite(id)}
      >
        ♥
      </button>
    </article>
  )
}

export default memo(CityCard)
