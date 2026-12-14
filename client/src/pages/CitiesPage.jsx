import { useMemo, useState } from 'react'
import { getCities } from '../api/weatherApi.jsx'
import CityList from '../components/cities/CityList.jsx'
import FilterBar from '../components/cities/FilterBar.jsx'
import StatusView from '../components/status/StatusView.jsx'
import { useFavorites } from '../context/FavoritesContext.jsx'
import { useDebounce } from '../hooks/useDebounce.jsx'
import { useFetch } from '../hooks/useFetch.jsx'
import { ALL_REGIONS, SORT_OPTIONS, filterCities, sortCities } from '../utils/cities.jsx'

const [DEFAULT_SORT_OPTION] = SORT_OPTIONS

const loadCities = (signal) => getCities({ signal })

export default function CitiesPage() {
  const [query, setQuery] = useState('')
  const [region, setRegion] = useState(ALL_REGIONS)
  const [sort, setSort] = useState(DEFAULT_SORT_OPTION.value)
  const { data: cities, loading, error, reload } = useFetch(loadCities)
  const { isFavorite, toggleFavorite } = useFavorites()
  const debouncedQuery = useDebounce(query)

  const visibleCities = useMemo(
    () => sortCities(filterCities(cities ?? [], { query: debouncedQuery, region }), sort),
    [cities, debouncedQuery, region, sort],
  )
  const isLoaded = !loading && !error

  return (
    <>
      <h1>Города</h1>
      <FilterBar
        query={query}
        onQueryChange={setQuery}
        region={region}
        onRegionChange={setRegion}
        sort={sort}
        onSortChange={setSort}
      />
      <p aria-live="polite">{isLoaded ? `Найдено: ${visibleCities.length}` : null}</p>
      <StatusView loading={loading} error={error} isEmpty={visibleCities.length === 0} onRetry={reload}>
        {() => <CityList cities={visibleCities} isFavorite={isFavorite} onToggleFavorite={toggleFavorite} />}
      </StatusView>
    </>
  )
}
