import { usePreferences } from '../../context/PreferencesContext.jsx'
import { getIconUrl } from '../../utils/cities.jsx'
import styles from './ForecastList.module.css'

const MS_IN_SECOND = 1000
const ICON_SIZE_PX = 64
const ISO_DATE_LENGTH = 'YYYY-MM-DD'.length

const DAY_FORMATTER = new Intl.DateTimeFormat('ru-RU', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
  timeZone: 'UTC',
})

export default function ForecastList({ forecast }) {
  const { formatTemp } = usePreferences()

  return (
    <ol className={styles.list}>
      {forecast.map(({ dt, temperature, description, icon }) => {
        const date = new Date(dt * MS_IN_SECOND)
        return (
          <li className={styles.day} key={dt}>
            <time className={styles.date} dateTime={date.toISOString().slice(0, ISO_DATE_LENGTH)}>
              {DAY_FORMATTER.format(date)}
            </time>
            <img src={getIconUrl(icon)} alt={description} width={ICON_SIZE_PX} height={ICON_SIZE_PX} />
            <span className={styles.temperature}>{formatTemp(temperature)}</span>
          </li>
        )
      })}
    </ol>
  )
}
