import styles from './Footer.module.css'

const WEATHER_SOURCE_URL = 'https://openweathermap.org'
const REPOSITORY_URL = 'https://github.com/easooh6/front_exam'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.text}>
          Данные о погоде: <a href={WEATHER_SOURCE_URL}>OpenWeather</a>
        </p>
        <p className={styles.text}>
          <a href={REPOSITORY_URL}>Код проекта на GitHub</a>
        </p>
      </div>
    </footer>
  )
}
