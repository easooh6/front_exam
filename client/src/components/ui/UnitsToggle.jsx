import { UNITS, usePreferences } from '../../context/PreferencesContext.jsx'
import styles from './ThemeToggle.module.css'

const UNIT_LABELS = {
  metric: 'Цельсий, °C',
  imperial: 'Фаренгейт, °F',
}

export default function UnitsToggle() {
  const { units, setUnits } = usePreferences()

  return (
    <fieldset className={styles.group}>
      <legend className="visually-hidden">Единицы температуры</legend>
      {UNITS.map((unit) => (
        <label className={styles.option} key={unit}>
          <input
            className={styles.input}
            type="radio"
            name="units"
            value={unit}
            checked={units === unit}
            onChange={() => setUnits(unit)}
          />
          {UNIT_LABELS[unit]}
        </label>
      ))}
    </fieldset>
  )
}
