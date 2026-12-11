import { THEMES, useTheme } from '../../context/ThemeContext.jsx'
import Button from './Button.jsx'

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const nextTheme = THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length]

  return (
    <Button variant="secondary" onClick={() => setTheme(nextTheme)}>
      Тема: {theme}
    </Button>
  )
}
