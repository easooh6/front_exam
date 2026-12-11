import { usePreferences } from '../../context/PreferencesContext.jsx'

export default function WeatherStats({ weather }) {
  const { formatTemp } = usePreferences()

  return (
    <dl>
      <dt>Температура</dt>
      <dd>{formatTemp(weather.temperature)}</dd>
      <dt>Влажность</dt>
      <dd>{weather.humidity} %</dd>
      <dt>Давление</dt>
      <dd>{weather.pressure} гПа</dd>
    </dl>
  )
}
