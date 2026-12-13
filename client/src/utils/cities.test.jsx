import { describe, expect, it } from 'vitest'
import cities from '../mocks/cities.json'
import { filterCities, sortCities } from './cities.jsx'

const UPPERCASE_QUERY = 'K'
const QUERY_REGION = 'Asia'
const MATCHING_IDS = ['almaty', 'tokyo']
const WARMEST_FIRST_IDS = ['nairobi', 'sydney', 'tokyo', 'london', 'new-york', 'almaty']
const ALPHABETICAL_IDS = ['almaty', 'london', 'nairobi', 'new-york', 'sydney', 'tokyo']

const getIds = (list) => list.map((city) => city.id)

describe('filterCities', () => {
  it('applies the case-insensitive query together with the region', () => {
    const result = filterCities(cities, { query: UPPERCASE_QUERY, region: QUERY_REGION })

    expect(getIds(result)).toEqual(MATCHING_IDS)
  })
})

describe('sortCities', () => {
  const unsortedCities = [...cities].reverse()
  const originalIds = getIds(unsortedCities)

  it.each([
    ['temp-desc', WARMEST_FIRST_IDS],
    ['name-asc', ALPHABETICAL_IDS],
  ])('orders cities by %s without mutating the input', (sortKey, expectedIds) => {
    const result = sortCities(unsortedCities, sortKey)

    expect(getIds(result)).toEqual(expectedIds)
    expect(getIds(unsortedCities)).toEqual(originalIds)
  })
})
