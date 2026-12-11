import { FavoritesProvider } from './FavoritesContext.jsx'
import { PreferencesProvider } from './PreferencesContext.jsx'
import { ThemeProvider } from './ThemeContext.jsx'

export default function AppProviders({ children }) {
  return (
    <ThemeProvider>
      <PreferencesProvider>
        <FavoritesProvider>{children}</FavoritesProvider>
      </PreferencesProvider>
    </ThemeProvider>
  )
}
