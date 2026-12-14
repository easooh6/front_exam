import { screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import { renderWithProviders } from '../test/renderWithProviders.jsx'
import NotFoundPage from './NotFoundPage.jsx'

it('shows the 404 heading and a link to the home page', () => {
  renderWithProviders(<NotFoundPage />)

  expect(screen.getByRole('heading', { name: /404/ })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'Go to the home page' })).toHaveAttribute('href', '/')
})
