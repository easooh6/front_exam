import CityCard from './CityCard.jsx'
import styles from './CityList.module.css'

export default function CityList({ cities, isFavorite, onToggleFavorite }) {
  return (
    <ul className={styles.list}>
      {cities.map((city) => (
        <li key={city.id}>
          <CityCard city={city} isFavorite={isFavorite(city.id)} onToggleFavorite={onToggleFavorite} />
        </li>
      ))}
    </ul>
  )
}
