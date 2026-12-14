# Weather Atlas

SPA с погодой по городам мира: каталог с поиском и фильтрами, прогноз на 5 дней, избранное и свои города.

## Скриншоты

| Главная | Каталог |
|---|---|
| ![Главная страница](docs/screenshots/home.png) | ![Каталог городов](docs/screenshots/cities.png) |

| Детали города | Форма с ошибкой |
|---|---|
| ![Погода и прогноз для Алматы](docs/screenshots/city-details.png) | ![Форма добавления города](docs/screenshots/form.png) |

| Тёмная тема | Высокий контраст |
|---|---|
| ![Каталог в тёмной теме](docs/screenshots/cities-dark.png) | ![Каталог в контрастной теме](docs/screenshots/cities-contrast.png) |

| Телефон, 360 px | Меню на телефоне |
|---|---|
| ![Каталог на телефоне](docs/screenshots/mobile.png) | ![Открытое меню на телефоне](docs/screenshots/mobile-menu.png) |

## Маршруты

| Путь | Страница | Что на ней |
|---|---|---|
| `/` | Главная | погода по геолокации, до 3 избранных городов |
| `/cities` | Города | поиск, фильтр по региону, сортировка |
| `/cities/:id` | Город | текущая погода и прогноз на 5 дней |
| `/favorites` | Избранное | отмеченные города, «Мои города», очистка с подтверждением |
| `/add` | Добавить город | форма с проверкой полей |
| `/settings` | Настройки | тема и единицы температуры |
| `*` | 404 | сообщение и ссылка на главную |

## Требования

| Требование | Где реализовано | Кто |
|---|---|---|
| F1. Компоненты по папкам | 21 компонент в `components/`: `layout`, `ui`, `cities`, `status`, `favorites`, `home` | оба |
| F2. Поиск, фильтр, сортировка, избранное | `CitiesPage`, `FilterBar`; `FavoritesPage` | Игорь; Андрей |
| F3. Эффекты с очисткой | `useFetch` (отмена запроса), `useDebounce` (таймер); `ThemeContext` (matchMedia), `NavMenu` (keydown), `LocalWeather` (интервал) | Игорь; Андрей |
| F4. Context | `ThemeContext`, `PreferencesContext`, `FavoritesContext` | Андрей |
| F5. Маршруты, 404, меню | `App`, `NavMenu`, `NotFoundPage` | Андрей |
| F6. Форма | `AddCityPage`, `utils/validation` | Андрей |
| F7. REST, загрузка, ошибка, пустой результат | `app/api`, `weatherApi`, `StatusView` | Игорь |
| F8. Свои хуки в нескольких местах | `useFetch` в 5 местах; `useLocalStorage` в 3 контекстах | Игорь; Андрей |
| F9. Оптимизации | `memo`, `useMemo`, debounce; `lazy`, `useCallback` и `useMemo` в контекстах | Игорь; Андрей |
| F10. Продвинутые паттерны | render props в `StatusView`; compound components в `Modal` | Игорь; Андрей |
| F11. 360 / 768 / 1280 px | CSS Grid в каталоге; бургер-меню, формы, избранное | Игорь; Андрей |
| F12. Доступность | темы с контрастом текста от 4.5:1, skip-link, видимый фокус, управление с клавиатуры | оба |

Lighthouse Accessibility: 100 на `/`, `/cities`, `/cities/almaty`, `/favorites`, `/add` и `/settings` в светлой, тёмной и контрастной темах.

## Библиотеки и благодарности

- Клиент: [React](https://react.dev), [Vite](https://vite.dev), [React Router](https://reactrouter.com)
- Тесты: [Vitest](https://vitest.dev), [React Testing Library](https://testing-library.com)
- Сервер: [Next.js](https://nextjs.org), [ioredis](https://github.com/redis/ioredis), [zod](https://zod.dev)
- Данные и иконки погоды: [OpenWeather](https://openweathermap.org)

## Кто за что отвечал

- **Андрей:** первая версия бэкенда с кэшем в Redis, темы и базовые стили, контексты и `useLocalStorage`, шапка, меню и навигация, UI-компоненты и модальное окно, главная, избранное, форма, настройки, 404.
