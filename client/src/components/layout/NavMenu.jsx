import { useEffect, useId, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import styles from './NavMenu.module.css'

const ESCAPE_KEY = 'Escape'

const MENU_ITEMS = [
  { to: '/', label: 'Главная' },
  { to: '/cities', label: 'Города' },
  { to: '/favorites', label: 'Избранное' },
  { to: '/add', label: 'Добавить' },
  { to: '/settings', label: 'Настройки' },
]

export default function NavMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const burgerRef = useRef(null)
  const listId = useId()

  useEffect(() => {
    if (!isOpen) return undefined
    const handleKeyDown = (event) => {
      if (event.key !== ESCAPE_KEY) return
      setIsOpen(false)
      burgerRef.current?.focus()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  return (
    <nav className={styles.nav} aria-label="Основное меню">
      <button
        className={styles.burger}
        type="button"
        ref={burgerRef}
        aria-expanded={isOpen}
        aria-controls={listId}
        onClick={() => setIsOpen((previous) => !previous)}
      >
        Меню
      </button>
      <ul className={isOpen ? `${styles.list} ${styles.open}` : styles.list} id={listId}>
        {MENU_ITEMS.map(({ to, label }) => (
          <li key={to}>
            <NavLink className={styles.link} to={to} end={to === '/'} onClick={() => setIsOpen(false)}>
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
