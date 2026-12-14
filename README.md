# Weather Atlas

A single-page app with the weather of cities around the world: a catalog with search and filters, a 5-day forecast, favorites and your own cities.

**Live demo:** https://front-exams.vercel.app (API: https://frontexams.vercel.app/api/cities)

## Why

The weather of many cities is collected on one page. Cities can be searched, filtered by region and sorted by temperature or humidity. Favorite cities and cities you added yourself are always at hand.

Who it is for:
- people choosing where to travel and comparing the weather in several cities;
- people whose family, colleagues or business trips are spread across different cities and time zones;
- keyboard and screen reader users: the whole app works without a mouse, and there is a high-contrast theme.

## Screenshots

| Home | Catalog |
|---|---|
| ![Home page](docs/screenshots/home.png) | ![City catalog](docs/screenshots/cities.png) |

| City details | Form with errors |
|---|---|
| ![Weather and forecast for Almaty](docs/screenshots/city-details.png) | ![Add a city form](docs/screenshots/form.png) |

| Dark theme | High contrast |
|---|---|
| ![Catalog in the dark theme](docs/screenshots/cities-dark.png) | ![Catalog in the high-contrast theme](docs/screenshots/cities-contrast.png) |

| Phone, 360 px | Menu on a phone |
|---|---|
| ![Catalog on a phone](docs/screenshots/mobile.png) | ![Open menu on a phone](docs/screenshots/mobile-menu.png) |

## Setup and run

You need Node.js 20.19+ or 22.12+ and a free OpenWeather API key.

1. API key: sign up at https://home.openweathermap.org/users/sign_up, the key appears under **API keys**. A new key does not work right away; it can take a couple of hours.
2. Dependencies and settings:
   ```bash
   git clone https://github.com/easooh6/front_exam.git
   cd front_exam
   npm install
   npm --prefix client install
   cp .env.example .env
   ```
   Put the key into `WEATHER_API=` in `.env`. `REDIS_URL` can stay empty: without it the cache is simply off.
3. Run in two terminals:
   ```bash
   npm run dev          # API on http://localhost:3000
   npm run dev:client   # client on http://localhost:5173
   ```
   Open http://localhost:5173. The client calls `/api`, and Vite proxies these requests to port 3000.

**Without a key and without the server.** Create `client/.env.local` with the line `VITE_USE_MOCKS=true` and run only `npm run dev:client` (or `npm --prefix client start`). The data then comes from `client/src/mocks`.

### Environment variables

| Where | Variable | Purpose |
|---|---|---|
| `.env` | `WEATHER_API` | OpenWeather key, server only |
| `.env` | `WEATHER_URL` | OpenWeather address, `http://api.openweathermap.org` by default |
| `.env` | `REDIS_URL` | optional: cache responses in Redis |
| `.env` | `WEATHER_CACHE_TTL` | cache lifetime in seconds, 1200 by default |
| `.env` | `CLIENT_ORIGIN` | client address for CORS, `*` by default |
| `client/.env.local` | `VITE_API_URL` | API address if it is on another domain; empty locally |
| `client/.env.local` | `VITE_USE_MOCKS` | `true` to work on mock data without the server |

The key never reaches the client: every `VITE_*` variable ends up in the bundle, so the key is not one of them.

## Commands

| Command | What it does |
|---|---|
| `npm test` | all client tests (Vitest + React Testing Library), from the root or from `client/` |
| `npm run lint:client` | checks for `.js` files and comments, then runs ESLint |
| `npm run build` | builds the server (Next.js) |
| `npm --prefix client run build` | builds the client into `client/dist` |

## Tests

20 tests in 11 files, run with one command: `npm test`.

| Kind | What they check |
|---|---|
| unit | `filterCities`, `sortCities`, `useDebounce`, `useLocalStorage`, API client error messages |
| component | `CityCard`, `ThemeToggle`, `NotFoundPage`, `App` (menu and 404 on an unknown route) |
| user interaction | catalog search, the add-a-city form, the clear-favorites dialog |

## Routes

| Path | Page | What is on it |
|---|---|---|
| `/` | Home | weather by geolocation, up to 3 favorite cities |
| `/cities` | Cities | search, region filter, sorting |
| `/cities/:id` | City | current weather and a 5-day forecast |
| `/favorites` | Favorites | marked cities, My cities, clearing with confirmation |
| `/add` | Add a city | form with field validation |
| `/settings` | Settings | color theme and temperature units |
| `*` | 404 | message and a link to the home page |

## API

Our own Next.js server (`app/api`) calls OpenWeather and keeps the key hidden. Errors always come as `{ "message": "..." }` with status 400, 404, 500, 502 or 504.

| Request | Response |
|---|---|
| `GET /api/cities` | the 24 catalog cities with current weather: `id`, `name`, `country`, `region`, `lat`, `lon`, `weather` |
| `GET /api/cities/:id` | the city, its current weather and `forecast`: 5 days, one point per local noon; an unknown `id` returns 404 |
| `GET /api/weather?city=Almaty&country=KZ` | weather by city name; the city name is the canonical one from the geocoder |
| `GET /api/weather?lat=43.24&lon=76.89` | weather by coordinates; over the ocean `city` is `null` |

External API: [OpenWeather](https://openweathermap.org/api) — `/geo/1.0/direct` and `/geo/1.0/reverse` (geocoding), `/data/2.5/weather` (current weather), `/data/2.5/forecast` (5-day forecast in 3-hour steps). Icons: `https://openweathermap.org/img/wn/{icon}@2x.png`.

## Deployment

Two Vercel projects from one repository:
- **server**: the repository root, variables `WEATHER_API` and `CLIENT_ORIGIN`;
- **client**: Root Directory `client`, variable `VITE_API_URL=https://frontexams.vercel.app`. `client/vercel.json` rewrites every path to `index.html`, so opening `/cities/almaty` directly and reloading the page work.

## Requirements

| Requirement | Where | Who |
|---|---|---|
| F1. Components in folders | 21 components in `components/`: `layout`, `ui`, `cities`, `status`, `favorites`, `home` | both |
| F2. Search, filter, sorting, favorites | `CitiesPage`, `FilterBar`; `FavoritesPage` | Igor; Andrey |
| F3. Effects with cleanup | `useFetch` (request abort), `useDebounce` (timer); `ThemeContext` (matchMedia), `NavMenu` (keydown), `LocalWeather` (interval) | Igor; Andrey |
| F4. Context | `ThemeContext`, `PreferencesContext`, `FavoritesContext` | Andrey |
| F5. Routes, 404, menu | `App`, `NavMenu`, `NotFoundPage` | Andrey |
| F6. Form | `AddCityPage`, `utils/validation` | Andrey |
| F7. REST, loading, error, empty states | `app/api`, `weatherApi`, `StatusView` | Igor |
| F8. Custom hooks used in several places | `useFetch` in 5 places; `useLocalStorage` in 3 contexts | Igor; Andrey |
| F9. Optimizations | `memo`, `useMemo`, debounce; `lazy`, `useCallback` and `useMemo` in contexts | Igor; Andrey |
| F10. Advanced patterns | render props in `StatusView`; compound components in `Modal` | Igor; Andrey |
| F11. 360 / 768 / 1280 px | CSS Grid in the catalog; burger menu, forms, favorites | Igor; Andrey |
| F12. Accessibility | themes with text contrast of 4.5:1 and above, skip link, visible focus, keyboard control | both |

Lighthouse Accessibility: 100 on `/`, `/cities`, `/cities/almaty`, `/favorites`, `/add` and `/settings` in the light, dark and high-contrast themes.

## Libraries and credits

- Client: [React](https://react.dev), [Vite](https://vite.dev), [React Router](https://reactrouter.com)
- Tests: [Vitest](https://vitest.dev), [React Testing Library](https://testing-library.com)
- Server: [Next.js](https://nextjs.org), [ioredis](https://github.com/redis/ioredis), [zod](https://zod.dev)
- Weather data and icons: [OpenWeather](https://openweathermap.org)

## Who did what

- **Igor:** client scaffold (Vite, router, tests, linter), the Next.js server (city catalog, details with forecast, CORS, running without Redis), the API client and `useFetch`, `StatusView`, the catalog with search, filter and sorting, the city page, the responsive grid, catalog tests, Vercel deployment, README, English interface.
- **Andrey:** the first backend version with a Redis cache, themes and base styles, contexts and `useLocalStorage`, header, menu and navigation, UI components and the modal dialog, home, favorites, form, settings and 404 pages.
