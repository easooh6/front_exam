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
      <h1>Избранное</h1>

      {!hasFavorites && !hasCustomCities ? (
        <p>
          Пока пусто. <Link to="/cities">Выбрать города в каталоге</Link>
        </p>
      ) : null}

      {hasFavorites ? (
        <>
          <div className={styles.actions}>
            <Modal>
              <Modal.Trigger variant="secondary">Очистить всё</Modal.Trigger>
              <Modal.Content title="Очистить избранное?">
                <p>Все города с отметкой ♥ будут убраны. Список «Мои города» останется.</p>
                <div className={styles.buttons}>
                  <Modal.Close>Отмена</Modal.Close>
                  <Modal.Close variant="danger" onClick={clearFavorites}>
                    Очистить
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
          <h2>Мои города</h2>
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
