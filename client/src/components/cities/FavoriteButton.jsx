import styles from './FavoriteButton.module.css'

const FAVORITE_SYMBOL = '♥'

function getFavoriteLabel(name, isFavorite) {
  if (isFavorite) return `Убрать ${name} из избранного`
  return `Добавить ${name} в избранное`
}

export default function FavoriteButton({ cityId, name, isFavorite, onToggleFavorite }) {
  return (
    <button
      className={styles.button}
      type="button"
      aria-pressed={isFavorite}
      aria-label={getFavoriteLabel(name, isFavorite)}
      onClick={() => onToggleFavorite(cityId)}
    >
      {FAVORITE_SYMBOL}
    </button>
  )
}
