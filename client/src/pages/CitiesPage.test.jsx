import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { getCities } from '../api/weatherApi.jsx'
import cities from '../mocks/cities.json'
import { renderWithProviders } from '../test/renderWithProviders.jsx'
import CitiesPage from './CitiesPage.jsx'

vi.mock('../api/weatherApi.jsx', () => ({ getCities: vi.fn() }))

const SEARCH_QUERY = 'alm'
const SEARCH_LABEL = 'Search cities'
const CITY_HEADING_LEVEL = 2

const getCityNames = () =>
  screen.getAllByRole('heading', { level: CITY_HEADING_LEVEL }).map((heading) => heading.textContent)

describe('CitiesPage', () => {
  it('keeps only the matching city after typing in the search field', async () => {
    getCities.mockResolvedValue(cities)
    const user = userEvent.setup()
    renderWithProviders(<CitiesPage />)
    await screen.findByRole('heading', { name: 'London' })

    await user.type(screen.getByLabelText(SEARCH_LABEL), SEARCH_QUERY)

    await waitFor(() => expect(getCityNames()).toEqual(['Almaty']))
  })
})
