import ThemeToggle from '../ui/ThemeToggle.jsx'
import NavMenu from './NavMenu.jsx'

export default function Header() {
  return (
    <header>
      <p>Weather Atlas</p>
      <NavMenu />
      <ThemeToggle />
    </header>
  )
}
