export const REGIONS = ['Europe', 'Asia', 'Americas', 'Africa', 'Oceania']
export const ALL_REGIONS = 'all'

export const SORT_OPTIONS = [
  { value: 'name-asc', label: 'По названию' },
  { value: 'temp-desc', label: 'Сначала тёплые' },
  { value: 'temp-asc', label: 'Сначала холодные' },
  { value: 'humidity-desc', label: 'Сначала влажные' },
]

const ICON_BASE_URL = 'https://openweathermap.org/img/wn'

export function getIconUrl(icon) {
  return `${ICON_BASE_URL}/${icon}@2x.png`
}

export function filterCities(cities, { query = '', region = ALL_REGIONS } = {}) {
  const normalizedQuery = query.trim().toLowerCase()
  return cities.filter((city) => {
    const matchesRegion = region === ALL_REGIONS || city.region === region
    const matchesQuery = [city.name, city.country].some((field) => field.toLowerCase().includes(normalizedQuery))
    return matchesRegion && matchesQuery
  })
}

const COMPARATORS = {
  'name-asc': (first, second) => first.name.localeCompare(second.name),
  'temp-desc': (first, second) => second.weather.temperature - first.weather.temperature,
  'temp-asc': (first, second) => first.weather.temperature - second.weather.temperature,
  'humidity-desc': (first, second) => second.weather.humidity - first.weather.humidity,
}

export function sortCities(cities, sortKey) {
  const comparator = COMPARATORS[sortKey] ?? COMPARATORS['name-asc']
  return [...cities].sort(comparator)
}
