import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import cities from '../../mocks/cities.json'
import { renderWithProviders } from '../../test/renderWithProviders.jsx'
import CityCard from './CityCard.jsx'

const [almaty] = cities
const ALMATY_TEMPERATURE_TEXT = '-3 °C'
const FAVORITE_BUTTON_NAME = /favorites/i

function renderCard({ isFavorite = false, onToggleFavorite = vi.fn() } = {}) {
  renderWithProviders(<CityCard city={almaty} isFavorite={isFavorite} onToggleFavorite={onToggleFavorite} />)
}

describe('CityCard', () => {
  it('shows the city name, temperature and weather icon', () => {
    renderCard()

    expect(screen.getByRole('heading', { name: almaty.name })).toBeInTheDocument()
    expect(screen.getByText(ALMATY_TEMPERATURE_TEXT)).toBeInTheDocument()
    expect(screen.getByRole('img', { name: almaty.weather.description })).toBeInTheDocument()
  })

  it('marks the favorite button as pressed for a favorite city', () => {
    renderCard({ isFavorite: true })

    expect(screen.getByRole('button', { name: FAVORITE_BUTTON_NAME })).toHaveAttribute('aria-pressed', 'true')
  })

  it('reports the city id when the favorite button is clicked', async () => {
    const user = userEvent.setup()
    const onToggleFavorite = vi.fn()
    renderCard({ onToggleFavorite })

    await user.click(screen.getByRole('button', { name: FAVORITE_BUTTON_NAME }))

    expect(onToggleFavorite).toHaveBeenCalledExactlyOnceWith(almaty.id)
  })
})
