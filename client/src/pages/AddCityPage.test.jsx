import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { getWeatherByCity } from '../api/weatherApi.jsx'
import { renderWithProviders } from '../test/renderWithProviders.jsx'
import AddCityPage from './AddCityPage.jsx'

vi.mock('../api/weatherApi.jsx', () => ({ getWeatherByCity: vi.fn() }))

async function fillForm(user, city, country) {
  await user.type(screen.getByLabelText('Город'), city)
  await user.type(screen.getByLabelText('Код страны'), country)
  await user.tab()
}

describe('AddCityPage', () => {
  beforeEach(() => localStorage.clear())

  it('shows an error and keeps submit disabled until the country is valid', async () => {
    const user = userEvent.setup()
    renderWithProviders(<AddCityPage />)
    await fillForm(user, 'Astana', 'RUS')

    expect(screen.getByRole('alert')).toHaveTextContent('Код страны: две латинские буквы')
    expect(screen.getByRole('button', { name: 'Добавить' })).toBeDisabled()

    await user.clear(screen.getByLabelText('Код страны'))
    await user.type(screen.getByLabelText('Код страны'), 'KZ')

    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Добавить' })).toBeEnabled()
  })

  it('shows a success message after the city is found', async () => {
    getWeatherByCity.mockResolvedValue({ city: 'Astana', country: 'KZ' })
    const user = userEvent.setup()
    renderWithProviders(<AddCityPage />)
    await fillForm(user, 'Astana', 'kz')

    await user.click(screen.getByRole('button', { name: 'Добавить' }))

    expect(await screen.findByRole('status')).toHaveTextContent('Город Astana добавлен')
    expect(getWeatherByCity).toHaveBeenCalledWith('Astana', 'KZ')
  })

  it('shows an error when the city does not exist', async () => {
    getWeatherByCity.mockRejectedValue({ status: 404 })
    const user = userEvent.setup()
    renderWithProviders(<AddCityPage />)
    await fillForm(user, 'Qwerty', 'KZ')

    await user.click(screen.getByRole('button', { name: 'Добавить' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('Город не найден')
  })
})
