import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import AppProviders from '../context/AppProviders.jsx'

export function renderWithProviders(ui, { initialEntries = ['/'] } = {}) {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <AppProviders>{ui}</AppProviders>
    </MemoryRouter>,
  )
}
