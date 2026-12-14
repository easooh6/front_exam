import { lazy, Suspense, useEffect } from 'react'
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

const APP_TITLE = 'Weather Atlas'

const PAGE_ROUTES = [
  { path: '/', title: 'Главная', Page: HomePage },
  { path: '/cities', title: 'Города', Page: CitiesPage },
  { path: '/cities/:id', title: 'Погода в городе', Page: CityDetailsPage },
  { path: '/favorites', title: 'Избранное', Page: FavoritesPage },
  { path: '/add', title: 'Добавить город', Page: AddCityPage },
  { path: '/settings', title: 'Настройки', Page: SettingsPage },
  { path: '*', title: 'Страница не найдена', Page: NotFoundPage },
]

function RoutePage({ title, Page }) {
  useEffect(() => {
    document.title = `${title} · ${APP_TITLE}`
  }, [title])

  return (
    <Suspense fallback={<StatusView loading />}>
      <Page />
    </Suspense>
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {PAGE_ROUTES.map(({ path, title, Page }) => (
          <Route key={path} path={path} element={<RoutePage title={title} Page={Page} />} />
        ))}
      </Route>
    </Routes>
  )
}
