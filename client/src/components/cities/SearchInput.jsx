import { useId } from 'react'
import styles from './Field.module.css'

export default function SearchInput({ value, onChange }) {
  const inputId = useId()

  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={inputId}>
        Поиск города
      </label>
      <input
        className={styles.control}
        id={inputId}
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  )
}
