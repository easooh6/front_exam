# Weather Atlas: project report

SFT6311 Front-end Development, final project. Authors: Igor, Andrey Girsky.
Demo: https://front-exams.vercel.app · Repository: https://github.com/easooh6/front_exam

## 1. Topic and users

Weather Atlas is a single-page app with the weather in 24 cities around the world. The problem it solves: to compare the weather in several cities, you usually have to open a separate page for each city. Here all the cities are on one page, and they can be searched, filtered by region and sorted by temperature or humidity. Favorite cities are marked with ♥, and cities outside the catalog can be added through a form.

Target users:
- people choosing where to travel and comparing the weather in several places;
- people whose family, colleagues or business trips are spread across different cities;
- keyboard and screen reader users: everything works without a mouse, and there is a high-contrast theme.

Architecture: the React client never calls OpenWeather directly. Requests go to our own Next.js server, which holds the API key, validates parameters and, when `REDIS_URL` is set, caches responses. The client and the server are deployed on Vercel as two projects.

![Architecture: client, server, OpenWeather and Redis](images/architecture.svg)

## 2. Components and routes

```
main
└── BrowserRouter
    └── AppProviders (theme, units, favorites)
        └── App
            └── Layout: Header (NavMenu, ThemeToggle), main, Footer
                ├── /            HomePage → LocalWeather, FavoriteCities
                ├── /cities      CitiesPage → FilterBar, CityList → CityCard
                ├── /cities/:id  CityDetailsPage → WeatherStats, ForecastList
                ├── /favorites   FavoritesPage → FavoriteCities, CustomCityCard, Modal
                ├── /add         AddCityPage → FormField
                ├── /settings    SettingsPage → ThemeToggle, UnitsToggle
                └── *            NotFoundPage
```

`Layout` is shared by all routes, so navigation only replaces the content of `main`. Focus moves there as well, so keyboard and screen reader users land on the new page right away.

## 3. State management

The rule: state lives where it is needed. If one component uses it, it is `useState`; if several pages use it, it is Context.

| State | Where it lives | Why |
|---|---|---|
| Search, filter, sorting | `useState` in `CitiesPage` | only the catalog needs it |
| Form fields and errors | `useState` in `AddCityPage` | only the form needs it |
| Whether the menu is open | `useState` in `NavMenu` | only the menu needs it |
| Theme | `ThemeContext` | the switch is in the header and in the settings |
| °C or °F | `PreferencesContext` | temperature is shown on almost every page |
| Favorites and custom cities | `FavoritesContext` | changed in the catalog, on the city page, in the form and on the favorites page |

There are three contexts so that changing the theme does not re-render components that only need favorites. Redux was not needed: there is little shared data, and it changes rarely.

Form errors are not stored. They are computed from the field values on every render, so they can never get out of sync with them. The state only keeps the list of fields the user has already touched: an error appears after the user leaves a field.

## 4. Custom hooks

### useFetch

`useFetch(fetcher)` returns `{ data, loading, error, reload }` and is used in five places: the catalog, the city page, favorites, My cities and the geolocation weather on the home page. This way loading and errors are handled the same way for every request.

Inside `useEffect` it creates an `AbortController`, passes its `signal` to `fetch` and calls `abort()` in the cleanup function. If the user leaves the page or opens another city, the old request is cancelled and its response cannot overwrite the new data. The effect depends only on `fetcher` and a reload counter. `fetcher` is declared outside the component or wrapped in `useCallback`, so its reference is stable and there is no infinite request loop. `reload` increments the counter; this is the Try again button.

### useLocalStorage

The hook works like `useState` but also saves the value to `localStorage`. All three contexts use it: for the theme, the units, favorites and custom cities.

If the storage holds broken JSON or the browser blocks access, the hook returns the initial value and the app does not crash. A test checks this.

## 5. Advanced patterns

### Render props in StatusView

Every request has four states: loading, error, empty result and data. `StatusView` handles the first three and receives the data markup as a function:

```jsx
<StatusView loading={loading} error={error} isEmpty={cities.length === 0} onRetry={reload}>
  {() => <CityList cities={cities} />}
</StatusView>
```

The function is called only when the data is already there, so no `null` checks are needed inside it. `StatusView` does not know what it renders, and the same component works in the catalog, on the city page, in favorites and on the home page. Status changes are announced to screen readers through `aria-live="polite"`, and an error comes with a Try again button. The API client turns errors into readable text: "Cannot reach the server", "City not found", "The weather service is temporarily unavailable".

### Compound components in Modal

The dialog is assembled from parts:

```jsx
<Modal>
  <Modal.Trigger>Clear all</Modal.Trigger>
  <Modal.Content title="Clear favorites?">
    <Modal.Close>Cancel</Modal.Close>
    <Modal.Close variant="danger" onClick={clearFavorites}>Clear</Modal.Close>
  </Modal.Content>
</Modal>
```

The page decides which buttons and text to show, and the connection between the parts is hidden in an internal context. With plain props, every new button would require changing the component itself.

Inside it uses the `<dialog>` element. The browser itself blocks the page underneath, closes the dialog on `Esc` and returns focus to the button, so none of this has to be written by hand.

## 6. Optimizations

- **`memo` on `CityCard`.** The catalog has 24 cards. Without `memo`, any change of page state, such as typing in the search field or changing the sort order, would re-render every card. With `memo`, only cards whose props changed are re-rendered.
- **`useMemo` for filtering and sorting.** The list is recomputed only when the data, query, region or sort order changes, not on every render of the page.
- **Search debounce.** `useDebounce` delays filtering until 300 ms after the last keystroke, so the list is not rebuilt for every letter.
- **Lazy routes.** Every page is loaded through `lazy` as a separate file, so the first visit does not download the code of all pages.
- **`useCallback` and `useMemo` in the contexts.** `CityCard` is wrapped in `memo`, but that only helps if its props do not change. `toggleFavorite` keeps the same reference between renders, so after clicking ♥ only that city's card is re-rendered, not all 24.

## 7. Tests

20 tests in 11 files with Vitest and React Testing Library, run with one command: `npm test`. Elements are found by role and label, actions go through `userEvent`, and the network is replaced by a mock of the `weatherApi` module or of `fetch`. This way the tests check the behaviour the user sees, not the internal structure of components.

| Kind | Tests |
|---|---|
| unit (8) | `filterCities` by query and region; `sortCities` by temperature and name without mutating the input; `useDebounce` with fake timers; `useLocalStorage` saves the value and survives broken JSON; the API client turns a network error and a 404 into readable messages |
| component (7) | `CityCard`: name, temperature, icon `alt`, `aria-pressed` on ♥; `ThemeToggle` marks the current theme; `NotFoundPage`; `App`: menu and 404 on an unknown address |
| user interaction (5) | typing "alm" in the search leaves only Almaty; form: an error for the code `RUS` and a disabled button, success and "City not found"; the clear-favorites dialog |

![All 20 tests pass](images/tests.png)

## 8. Accessibility

### Lighthouse

Accessibility category, checked on 14 December 2026 on the local build with real data:

| Page | Light | Dark | High contrast |
|---|---|---|---|
| `/` | 100 | 100 | 100 |
| `/cities` | 100 | 100 | 100 |
| `/cities/almaty` | 100 | 100 | 100 |
| `/favorites` | 100 | 100 | 100 |
| `/add` | 100 | 100 | 100 |
| `/settings` | 100 | 100 | 100 |

### Contrast

The lowest values among the color pairs in use. WCAG AA requires 4.5:1 for text and 3:1 for borders and focus indicators.

| Pair | Light | Dark | High contrast |
|---|---|---|---|
| Body text | 15.45 | 13.87 | 21 |
| Secondary text | 6.62 | 7.58 | 16.82 |
| Links | 6.26 | 7.48 | 19.55 |
| Error text | 6.13 | 7.58 | 10.28 |
| Text on the primary button | 6.66 | 8.71 | 19.55 |
| Text on the red button | 6.53 | 8.81 | 10.28 |
| Focus outline | 4.69 | 10.73 | 16.74 |
| Borders | 3.54 | 3.98 | 21 |

### Keyboard only

The whole scenario was checked: home → catalog → search → filter → ♥ → city page → favorites → clearing → form → settings.

- Focus was visible at every step.
- The first link reached with `Tab` skips straight to the content.
- In the confirmation dialog focus lands on Cancel. `Esc` closes the dialog and returns focus to Clear all.
- After the form is submitted, focus moves to the Add another button.

### Screens

Every page was checked at 360, 768 and 1280 px in all three themes: there is no horizontal scrolling.

The check found and fixed one problem: white clouds on the weather icons disappeared on light cards, and the dark moon on dark cards. The icons now have a light blue background.

## 9. Known limitations

- **OpenWeather limit.** The free key allows 60 requests per minute. The catalog requests the weather for all 24 cities at once, so without a cache a few quick reloads in a row can hit the limit, and OpenWeather then blocks the key for a while. The server drops the cities it could not get weather for, and if it got none, the client shows "The weather service is temporarily unavailable" with a Try again button.
- **Cache only with Redis.** Redis is not connected on Vercel, so every request goes to OpenWeather. Locally the cache is turned on with the `REDIS_URL` variable.
- **Geolocation needs HTTPS** and the user's permission. It works on the demo link; if access is denied, the user sees a clear message and a link to the catalog.
- **The catalog is fixed:** 24 cities in `src/data/cities.json`. Other cities can only be added to My cities, and they are stored in one browser's `localStorage`, without syncing between devices.
- **The 5-day forecast** is built from the free forecast in 3-hour steps: for each day it takes the point closest to local noon, not the daily high and low.
- **The interface is in English only**; there is no language switch.
