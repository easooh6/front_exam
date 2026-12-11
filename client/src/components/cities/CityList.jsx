import CityCard from './CityCard.jsx'

export default function CityList({ cities, favorites, onToggleFavorite }) {
  return (
    <ul>
      {cities.map((city) => (
        <li key={city.id}>
          <CityCard city={city} isFavorite={favorites.includes(city.id)} onToggleFavorite={onToggleFavorite} />
        </li>
      ))}
    </ul>
  )
}
