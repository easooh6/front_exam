import { Link } from 'react-router-dom'
import ThemeToggle from '../ui/ThemeToggle.jsx'
import styles from './Header.module.css'
import NavMenu from './NavMenu.jsx'

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link className={styles.logo} to="/">
          Weather Atlas
        </Link>
        <NavMenu />
        <div className={styles.theme}>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
