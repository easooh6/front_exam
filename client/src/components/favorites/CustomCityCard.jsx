import { useCallback } from 'react'
import { getWeatherByCity } from '../../api/weatherApi.jsx'
import { usePreferences } from '../../context/PreferencesContext.jsx'
import { useFetch } from '../../hooks/useFetch.jsx'
import StatusView from '../status/StatusView.jsx'
import Button from '../ui/Button.jsx'
import styles from './CustomCityCard.module.css'

export default function CustomCityCard({ customCity, onRemove }) {
  const { id, city, country, note } = customCity
  const { formatTemp } = usePreferences()
  const loadWeather = useCallback((signal) => getWeatherByCity(city, country, { signal }), [city, country])
  const { data: weather, loading, error, reload } = useFetch(loadWeather)

  return (
    <article className={styles.card}>
      <h3 className={styles.name}>
        {city}, {country}
      </h3>
      {note ? <p className={styles.note}>{note}</p> : null}
      <StatusView loading={loading} error={error} onRetry={reload}>
        {() => <p className={styles.temperature}>{formatTemp(weather.temperature)}</p>}
      </StatusView>
      <Button variant="secondary" aria-label={`Удалить ${city}`} onClick={() => onRemove(id)}>
        Удалить
      </Button>
    </article>
  )
}
