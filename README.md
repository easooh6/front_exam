# Weather Atlas

SPA с погодой по городам мира: каталог с поиском и фильтрами, прогноз на 5 дней, избранное и свои города.

**Демо:** https://front-exams.vercel.app (API: https://frontexams.vercel.app/api/cities)

## Зачем

Погода по многим городам собрана на одной странице. Города можно искать, фильтровать по региону и сортировать по температуре или влажности. Любимые и добавленные вручную города всегда под рукой.

Для кого:
- для тех, кто выбирает, куда поехать, и сравнивает погоду в нескольких городах;
- для тех, у кого родные, коллеги или командировки в разных городах и часовых поясах;
- для пользователей клавиатуры и скринридеров: приложение проходится без мыши, есть контрастная тема.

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

## Установка и запуск

Нужен Node.js 20.19+ или 22.12+ и бесплатный ключ OpenWeather.

1. Ключ: зарегистрируйтесь на https://home.openweathermap.org/users/sign_up, ключ появится в разделе **API keys**. Новый ключ начинает работать не сразу, иногда через пару часов.
2. Зависимости и настройки:
   ```bash
   git clone https://github.com/easooh6/front_exam.git
   cd front_exam
   npm install
   npm --prefix client install
   cp .env.example .env
   ```
   В `.env` впишите ключ в `WEATHER_API=`. `REDIS_URL` можно оставить пустым: без него кэш просто выключен.
3. Запуск в двух терминалах:
   ```bash
   npm run dev          # API на http://localhost:3000
   npm run dev:client   # клиент на http://localhost:5173
   ```
   Откройте http://localhost:5173. Клиент обращается к `/api`, Vite проксирует запросы на порт 3000.

**Без ключа и без сервера.** Создайте `client/.env.local` со строкой `VITE_USE_MOCKS=true` и запустите только `npm run dev:client` (или `npm --prefix client start`). Данные возьмутся из `client/src/mocks`.

### Переменные окружения

| Где | Переменная | Зачем |
|---|---|---|
| `.env` | `WEATHER_API` | ключ OpenWeather, только на сервере |
| `.env` | `WEATHER_URL` | адрес OpenWeather, по умолчанию `http://api.openweathermap.org` |
| `.env` | `REDIS_URL` | необязательно: кэш ответов в Redis |
| `.env` | `WEATHER_CACHE_TTL` | время жизни кэша в секундах, по умолчанию 1200 |
| `.env` | `CLIENT_ORIGIN` | адрес клиента для CORS, по умолчанию `*` |
| `client/.env.local` | `VITE_API_URL` | адрес API, если он на другом домене; локально пусто |
| `client/.env.local` | `VITE_USE_MOCKS` | `true` — работать на моках без сервера |

Ключ никогда не попадает в клиент: все переменные `VITE_*` оказываются в бандле, поэтому ключа среди них нет.

## Команды

| Команда | Что делает |
|---|---|
| `npm test` | все тесты клиента (Vitest + React Testing Library), из корня или из `client/` |
| `npm run lint:client` | проверка на файлы `.js` и комментарии, затем ESLint |
| `npm run build` | сборка сервера (Next.js) |
| `npm --prefix client run build` | сборка клиента в `client/dist` |

## Тесты

20 тестов в 11 файлах, запускаются одной командой `npm test`.

| Вид | Что проверяют |
|---|---|
| unit | `filterCities`, `sortCities`, `useDebounce`, `useLocalStorage`, сообщения об ошибках API-клиента |
| component | `CityCard`, `ThemeToggle`, `NotFoundPage`, `App` (меню и 404 на неизвестном маршруте) |
| user interaction | поиск в каталоге, форма добавления города, модальное окно очистки избранного |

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

## API

Свой сервер на Next.js (`app/api`) ходит в OpenWeather и прячет ключ. Ошибки всегда приходят как `{ "message": "..." }` с кодом 400, 404, 500, 502 или 504.

| Запрос | Ответ |
|---|---|
| `GET /api/cities` | 24 города каталога с текущей погодой: `id`, `name`, `country`, `region`, `lat`, `lon`, `weather` |
| `GET /api/cities/:id` | город, текущая погода и `forecast`: 5 дней, по одной точке на местный полдень; неизвестный `id` → 404 |
| `GET /api/weather?city=Almaty&country=KZ` | погода по названию города, имя города каноническое из геокодера |
| `GET /api/weather?lat=43.24&lon=76.89` | погода по координатам; над океаном `city: null` |

Внешний API — [OpenWeather](https://openweathermap.org/api): `/geo/1.0/direct` и `/geo/1.0/reverse` (геокодер), `/data/2.5/weather` (текущая погода), `/data/2.5/forecast` (прогноз на 5 дней с шагом 3 часа). Иконки: `https://openweathermap.org/img/wn/{icon}@2x.png`.

## Деплой

Два проекта на Vercel из одного репозитория:
- **сервер**: корень репозитория, переменные `WEATHER_API` и `CLIENT_ORIGIN`;
- **клиент**: Root Directory `client`, переменная `VITE_API_URL=https://frontexams.vercel.app`. В `client/vercel.json` все пути переписываются на `index.html`, поэтому прямой заход на `/cities/almaty` и обновление страницы работают.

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

- **Игорь:** каркас клиента (Vite, роутер, тесты, линтер), сервер на Next.js (каталог городов, детали с прогнозом, CORS, работа без Redis), API-клиент и `useFetch`, `StatusView`, каталог с поиском, фильтром и сортировкой, страница города, адаптивная сетка, тесты каталога, деплой на Vercel, README.
- **Андрей:** первая версия бэкенда с кэшем в Redis, темы и базовые стили, контексты и `useLocalStorage`, шапка, меню и навигация, UI-компоненты и модальное окно, главная, избранное, форма, настройки, 404.
