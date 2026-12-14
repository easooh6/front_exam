import { Link } from 'react-router-dom'
import CustomCityCard from '../components/favorites/CustomCityCard.jsx'
import FavoriteCities from '../components/favorites/FavoriteCities.jsx'
import Modal from '../components/ui/Modal.jsx'
import { useFavorites } from '../context/FavoritesContext.jsx'
import styles from './FavoritesPage.module.css'

export default function FavoritesPage() {
  const { favorites, clearFavorites, customCities, removeCustomCity } = useFavorites()
  const hasFavorites = favorites.length > 0
  const hasCustomCities = customCities.length > 0

  return (
    <>
      <h1>Favorites</h1>

      {!hasFavorites && !hasCustomCities ? (
        <p>
          Nothing here yet. <Link to="/cities">Pick cities in the catalog</Link>
        </p>
      ) : null}

      {hasFavorites ? (
        <>
          <div className={styles.actions}>
            <Modal>
              <Modal.Trigger variant="secondary">Clear all</Modal.Trigger>
              <Modal.Content title="Clear favorites?">
                <p>All cities marked with ♥ will be removed. My cities will stay.</p>
                <div className={styles.buttons}>
                  <Modal.Close>Cancel</Modal.Close>
                  <Modal.Close variant="danger" onClick={clearFavorites}>
                    Clear
                  </Modal.Close>
                </div>
              </Modal.Content>
            </Modal>
          </div>
          <FavoriteCities />
        </>
      ) : null}

      {hasCustomCities ? (
        <section>
          <h2>My cities</h2>
          <ul className={styles.list}>
            {customCities.map((customCity) => (
              <li key={customCity.id}>
                <CustomCityCard customCity={customCity} onRemove={removeCustomCity} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  )
}
