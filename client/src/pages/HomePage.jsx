import { useState } from 'react'
import { Link } from 'react-router-dom'
import FavoriteCities from '../components/favorites/FavoriteCities.jsx'
import LocalWeather from '../components/home/LocalWeather.jsx'
import Button from '../components/ui/Button.jsx'
import { useFavorites } from '../context/FavoritesContext.jsx'

const PREVIEW_LIMIT = 3
const LOCATION_ERROR = 'Could not get your location. Allow location access in the browser or find the city in the catalog.'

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
      <h1>Home</h1>
      <p>
        Weather Atlas brings the weather of cities around the world into one place. Compare cities in the{' '}
        <Link to="/cities">catalog</Link>, mark your favorites and <Link to="/add">add your own</Link>.
      </p>

      <section>
        <h2>Weather near me</h2>
        <Button disabled={locating} onClick={handleLocate}>
          {locating ? 'Locating…' : 'Show weather'}
        </Button>
        {locationError ? <p role="alert">{locationError}</p> : null}
        {coords ? <LocalWeather lat={coords.lat} lon={coords.lon} /> : null}
      </section>

      <section>
        <h2>Favorite cities</h2>
        {favorites.length > 0 ? (
          <>
            <FavoriteCities limit={PREVIEW_LIMIT} />
            <p>
              <Link to="/favorites">All favorites</Link>
            </p>
          </>
        ) : (
          <p>
            Nothing here yet. <Link to="/cities">Pick cities in the catalog</Link>
          </p>
        )}
      </section>
    </>
  )
}
