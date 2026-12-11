import { useId } from 'react'
import { ALL_REGIONS, REGIONS } from '../../utils/cities.jsx'
import SearchInput from './SearchInput.jsx'
import SortSelect from './SortSelect.jsx'

export default function FilterBar({ query, onQueryChange, region, onRegionChange, sort, onSortChange }) {
  const regionId = useId()

  return (
    <form role="search" onSubmit={(event) => event.preventDefault()}>
      <SearchInput value={query} onChange={onQueryChange} />
      <div>
        <label htmlFor={regionId}>Регион</label>
        <select id={regionId} value={region} onChange={(event) => onRegionChange(event.target.value)}>
          <option value={ALL_REGIONS}>Все регионы</option>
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
