import { useId } from 'react'
import { SORT_OPTIONS } from '../../utils/cities.jsx'

export default function SortSelect({ value, onChange }) {
  const selectId = useId()

  return (
    <div>
      <label htmlFor={selectId}>Сортировка</label>
      <select id={selectId} value={value} onChange={(event) => onChange(event.target.value)}>
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}
