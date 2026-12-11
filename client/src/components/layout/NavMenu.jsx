import { NavLink } from 'react-router-dom'

const MENU_ITEMS = [
  { to: '/', label: 'Главная' },
  { to: '/cities', label: 'Города' },
  { to: '/favorites', label: 'Избранное' },
  { to: '/add', label: 'Добавить' },
  { to: '/settings', label: 'Настройки' },
]

export default function NavMenu() {
  return (
    <nav aria-label="Основное меню">
      <ul>
        {MENU_ITEMS.map(({ to, label }) => (
          <li key={to}>
            <NavLink to={to} end={to === '/'}>
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
