import { useId } from 'react'
import { ALL_REGIONS, REGIONS } from '../../utils/cities.jsx'
import SearchInput from './SearchInput.jsx'
import SortSelect from './SortSelect.jsx'
import fieldStyles from './Field.module.css'
import styles from './FilterBar.module.css'

const ALL_REGIONS_LABEL = 'Все регионы'

function preventSubmit(event) {
  event.preventDefault()
}

export default function FilterBar({ query, onQueryChange, region, onRegionChange, sort, onSortChange }) {
  const regionId = useId()

  return (
    <form className={styles.bar} role="search" onSubmit={preventSubmit}>
      <SearchInput value={query} onChange={onQueryChange} />
      <div className={fieldStyles.field}>
        <label className={fieldStyles.label} htmlFor={regionId}>
          Регион
        </label>
        <select
          className={fieldStyles.control}
          id={regionId}
          value={region}
          onChange={(event) => onRegionChange(event.target.value)}
        >
          <option value={ALL_REGIONS}>{ALL_REGIONS_LABEL}</option>
          {REGIONS.map((regionName) => (
            <option key={regionName} value={regionName}>
              {regionName}
            </option>
          ))}
        </select>
      </div>
      <SortSelect value={sort} onChange={onSortChange} />
    </form>
  )
}
