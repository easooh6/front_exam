import { describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import App from './App.jsx'
import { renderWithProviders } from './test/renderWithProviders.jsx'

const MENU_LINK_NAMES = ['Главная', 'Города', 'Избранное', 'Добавить', 'Настройки']

describe('App', () => {
  it('shows the 404 heading on an unknown route', async () => {
    renderWithProviders(<App />, { initialEntries: ['/abc'] })
    expect(await screen.findByRole('heading', { level: 1, name: /404/ })).toBeInTheDocument()
  })

  it('renders the main menu links', async () => {
    renderWithProviders(<App />)
    await screen.findByRole('heading', { level: 1, name: 'Главная' })
    const menu = screen.getByRole('navigation', { name: 'Основное меню' })
    MENU_LINK_NAMES.forEach((name) => {
      expect(menu).toContainElement(screen.getAllByRole('link', { name })[0])
    })
  })
})
