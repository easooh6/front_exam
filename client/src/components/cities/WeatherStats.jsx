import styles from './WeatherStats.module.css'

const HUMIDITY_UNIT = '%'
const PRESSURE_UNIT = 'hPa'

export default function WeatherStats({ humidity, pressure }) {
  return (
    <dl className={styles.stats}>
      <div className={styles.item}>
        <dt className={styles.term}>Humidity</dt>
        <dd className={styles.value}>
          {humidity} {HUMIDITY_UNIT}
        </dd>
      </div>
      <div className={styles.item}>
        <dt className={styles.term}>Pressure</dt>
        <dd className={styles.value}>
          {pressure} {PRESSURE_UNIT}
        </dd>
      </div>
    </dl>
  )
}
