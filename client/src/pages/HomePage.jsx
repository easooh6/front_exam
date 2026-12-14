import { useState } from 'react'
import { Link } from 'react-router-dom'
import FavoriteCities from '../components/favorites/FavoriteCities.jsx'
import LocalWeather from '../components/home/LocalWeather.jsx'
import Button from '../components/ui/Button.jsx'
import { useFavorites } from '../context/FavoritesContext.jsx'

const PREVIEW_LIMIT = 3
const LOCATION_ERROR = 'Не удалось определить местоположение. Разрешите доступ в браузере или найдите город в каталоге.'

export default function HomePage() {
  const { favorites } = useFavorites()
  const [coords, setCoords] = useState(null)
  const [locating, setLocating] = useState(false)
  const [locationError, setLocationError] = useState(null)

  const handleLocate = () => {
    if (!navigator.geolocation) {
      setLocationError(LOCATION_ERROR)
      return
    }
    setLocating(true)
    setLocationError(null)
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoords({ lat: position.coords.latitude, lon: position.coords.longitude })
        setLocating(false)
      },
      () => {
        setLocationError(LOCATION_ERROR)
        setLocating(false)
      },
      { timeout: 10000 },
    )
  }

  return (
    <>
      <h1>Главная</h1>
      <p>
        Weather Atlas собирает погоду по городам мира в одном месте. Сравнивайте города в{' '}
        <Link to="/cities">каталоге</Link>, отмечайте любимые и <Link to="/add">добавляйте свои</Link>.
      </p>

      <section>
        <h2>Погода рядом со мной</h2>
        <Button disabled={locating} onClick={handleLocate}>
          {locating ? 'Определяем…' : 'Показать погоду'}
        </Button>
        {locationError ? <p role="alert">{locationError}</p> : null}
        {coords ? <LocalWeather lat={coords.lat} lon={coords.lon} /> : null}
      </section>

      <section>
        <h2>Избранные города</h2>
        {favorites.length > 0 ? (
          <>
            <FavoriteCities limit={PREVIEW_LIMIT} />
            <p>
              <Link to="/favorites">Всё избранное</Link>
            </p>
          </>
        ) : (
          <p>
            Пока пусто. <Link to="/cities">Выбрать города в каталоге</Link>
          </p>
        )}
      </section>
    </>
  )
}
