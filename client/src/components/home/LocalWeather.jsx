import { useCallback, useEffect } from 'react'
import { getWeatherByCoords } from '../../api/weatherApi.jsx'
import { usePreferences } from '../../context/PreferencesContext.jsx'
import { useFetch } from '../../hooks/useFetch.jsx'
import WeatherStats from '../cities/WeatherStats.jsx'
import StatusView from '../status/StatusView.jsx'
import styles from './LocalWeather.module.css'

const REFRESH_INTERVAL_MS = 10 * 60 * 1000

export default function LocalWeather({ lat, lon }) {
  const { formatTemp } = usePreferences()
  const loadWeather = useCallback((signal) => getWeatherByCoords(lat, lon, { signal }), [lat, lon])
  const { data: weather, loading, error, reload } = useFetch(loadWeather)

  useEffect(() => {
    const timerId = setInterval(reload, REFRESH_INTERVAL_MS)
    return () => clearInterval(timerId)
  }, [reload])

  return (
    <StatusView loading={loading} error={error} onRetry={reload}>
      {() => (
        <div className={styles.weather}>
          <h3 className={styles.city}>{weather.city ?? 'Ваше местоположение'}</h3>
          <p className={styles.temperature}>{formatTemp(weather.temperature)}</p>
          <WeatherStats humidity={weather.humidity} pressure={weather.pressure} />
        </div>
      )}
    </StatusView>
  )
}
