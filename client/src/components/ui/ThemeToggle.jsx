import { useId } from 'react'
import { THEMES, useTheme } from '../../context/ThemeContext.jsx'
import styles from './ThemeToggle.module.css'

const THEME_LABELS = {
  light: 'Светлая',
  dark: 'Тёмная',
  contrast: 'Контраст',
}

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const groupName = useId()

  return (
    <fieldset className={styles.group}>
      <legend className="visually-hidden">Тема оформления</legend>
      {THEMES.map((themeName) => (
        <label className={styles.option} key={themeName}>
          <input
            className={styles.input}
            type="radio"
            name={groupName}
            value={themeName}
            checked={theme === themeName}
            onChange={() => setTheme(themeName)}
          />
          {THEME_LABELS[themeName]}
        </label>
      ))}
    </fieldset>
  )
}
