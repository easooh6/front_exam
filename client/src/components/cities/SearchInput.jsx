import { useId } from 'react'

export default function SearchInput({ value, onChange }) {
  const inputId = useId()

  return (
    <div>
      <label htmlFor={inputId}>Поиск города</label>
      <input id={inputId} type="search" value={value} onChange={(event) => onChange(event.target.value)} />
    </div>
  )
}
