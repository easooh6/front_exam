import { usePreferences } from '../../context/PreferencesContext.jsx'
import { getIconUrl } from '../../utils/cities.jsx'

const MS_IN_SECOND = 1000

export default function ForecastList({ forecast }) {
  const { formatTemp } = usePreferences()

  return (
    <ul>
      {forecast.map((day) => (
        <li key={day.dt}>
          <time dateTime={new Date(day.dt * MS_IN_SECOND).toISOString()}>
            {new Date(day.dt * MS_IN_SECOND).toLocaleDateString()}
          </time>
          <img src={getIconUrl(day.icon)} alt={day.description} width="50" height="50" />
          <span>{formatTemp(day.temperature)}</span>
        </li>
      ))}
    </ul>
  )
}
