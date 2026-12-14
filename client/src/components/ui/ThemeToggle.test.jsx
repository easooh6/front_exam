import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, expect, it } from 'vitest'
import { renderWithProviders } from '../../test/renderWithProviders.jsx'
import ThemeToggle from './ThemeToggle.jsx'

beforeEach(() => localStorage.clear())

it('marks the current theme and applies the chosen one', async () => {
  const user = userEvent.setup()
  renderWithProviders(<ThemeToggle />)
  expect(screen.getByRole('radio', { name: 'Светлая' })).toBeChecked()

  await user.click(screen.getByRole('radio', { name: 'Тёмная' }))

  expect(screen.getByRole('radio', { name: 'Тёмная' })).toBeChecked()
  expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
})
