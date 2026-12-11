import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout.jsx'
import StatusView from './components/status/StatusView.jsx'

const HomePage = lazy(() => import('./pages/HomePage.jsx'))
const CitiesPage = lazy(() => import('./pages/CitiesPage.jsx'))
const CityDetailsPage = lazy(() => import('./pages/CityDetailsPage.jsx'))
const FavoritesPage = lazy(() => import('./pages/FavoritesPage.jsx'))
const AddCityPage = lazy(() => import('./pages/AddCityPage.jsx'))
const SettingsPage = lazy(() => import('./pages/SettingsPage.jsx'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'))

const PAGE_ROUTES = [
  { path: '/', Page: HomePage },
  { path: '/cities', Page: CitiesPage },
  { path: '/cities/:id', Page: CityDetailsPage },
  { path: '/favorites', Page: FavoritesPage },
  { path: '/add', Page: AddCityPage },
  { path: '/settings', Page: SettingsPage },
  { path: '*', Page: NotFoundPage },
]

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {PAGE_ROUTES.map(({ path, Page }) => (
          <Route
            key={path}
            path={path}
            element={
              <Suspense fallback={<StatusView loading />}>
                <Page />
              </Suspense>
            }
          />
        ))}
      </Route>
    </Routes>
  )
}
