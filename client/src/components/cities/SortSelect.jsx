import { useId } from 'react'
import { SORT_OPTIONS } from '../../utils/cities.jsx'
import styles from './Field.module.css'

export default function SortSelect({ value, onChange }) {
  const selectId = useId()

  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={selectId}>
        Сортировка
      </label>
      <select className={styles.control} id={selectId} value={value} onChange={(event) => onChange(event.target.value)}>
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}
