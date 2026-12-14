import cities from '../mocks/cities.json'
import cityDetails from '../mocks/cityDetails.json'

const API_BASE_URL = import.meta.env.VITE_API_URL ?? ''
const USE_MOCKS = import.meta.env.VITE_USE_MOCKS === 'true'
const CITIES_PATH = '/api/cities'
const WEATHER_PATH = '/api/weather'
const MOCK_DELAY_MS = 300
const NOT_FOUND_STATUS = 404
const NETWORK_ERROR_STATUS = 0
const ABORT_ERROR_NAME = 'AbortError'
const CITY_NOT_FOUND_MESSAGE = 'City not found'
const NETWORK_ERROR_MESSAGE = 'Cannot reach the server. Check your connection and try again.'
const DEFAULT_ERROR_MESSAGE = 'Could not load the data. Please try again.'
const ERROR_MESSAGES_BY_STATUS = {
  400: 'The request is invalid.',
  404: CITY_NOT_FOUND_MESSAGE,
  429: 'Too many requests. Wait a minute and try again.',
  500: 'The weather service is temporarily unavailable. Please try later.',
  502: 'The weather service is temporarily unavailable. Please try later.',
  504: 'The weather service did not respond in time. Please try later.',
}

export class ApiError extends Error {
  constructor(message, status) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

function getErrorMessage(status) {
  return ERROR_MESSAGES_BY_STATUS[status] ?? DEFAULT_ERROR_MESSAGE
}

async function fetchOrThrowNetworkError(url, signal) {
  try {
    return await fetch(url, { signal })
  } catch (error) {
    if (error.name === ABORT_ERROR_NAME) throw error
    throw new ApiError(NETWORK_ERROR_MESSAGE, NETWORK_ERROR_STATUS)
  }
}

async function request(path, { signal } = {}) {
  const response = await fetchOrThrowNetworkError(`${API_BASE_URL}${path}`, signal)
  if (!response.ok) throw new ApiError(getErrorMessage(response.status), response.status)
  return response.json()
}

function requestWeather(query, options) {
  return request(`${WEATHER_PATH}?${new URLSearchParams(query)}`, options)
}

function createAbortError() {
  return new DOMException('The request was aborted', ABORT_ERROR_NAME)
}

function resolveAfterDelay(getValue, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(createAbortError())
      return
    }
    const handleAbort = () => {
      clearTimeout(timerId)
      reject(createAbortError())
    }
    const timerId = setTimeout(() => {
      signal?.removeEventListener('abort', handleAbort)
      try {
        resolve(getValue())
      } catch (error) {
        reject(error)
      }
    }, MOCK_DELAY_MS)
    signal?.addEventListener('abort', handleAbort, { once: true })
  })
}

function findCityById(id) {
  const city = cities.find((item) => item.id === id)
  if (!city) throw new ApiError(CITY_NOT_FOUND_MESSAGE, NOT_FOUND_STATUS)
  return city
}

function toWeather(city) {
  return {
    city: city.name,
    country: city.country,
    latitude: city.lat,
    longitude: city.lon,
    temperature: city.weather.temperature,
    humidity: city.weather.humidity,
    pressure: city.weather.pressure,
  }
}

function findCityByName(name, country) {
  const normalizedName = String(name).toLowerCase()
  const city = cities.find(
    (item) => item.name.toLowerCase() === normalizedName && (!country || item.country === country),
  )
  if (!city) throw new ApiError(CITY_NOT_FOUND_MESSAGE, NOT_FOUND_STATUS)
  return city
}

function squaredDistance(city, lat, lon) {
  return (city.lat - lat) ** 2 + (city.lon - lon) ** 2
}

function findNearestCity(lat, lon) {
  return cities.reduce((nearest, city) =>
    squaredDistance(city, lat, lon) < squaredDistance(nearest, lat, lon) ? city : nearest,
  )
}

export function getCities({ signal } = {}) {
  if (USE_MOCKS) return resolveAfterDelay(() => cities, signal)
  return request(CITIES_PATH, { signal })
}

export function getCity(id, { signal } = {}) {
  if (USE_MOCKS) {
    return resolveAfterDelay(() => ({ ...findCityById(id), forecast: cityDetails.forecast }), signal)
  }
  return request(`${CITIES_PATH}/${encodeURIComponent(id)}`, { signal })
}

export function getWeatherByCity(city, country, { signal } = {}) {
  if (USE_MOCKS) return resolveAfterDelay(() => toWeather(findCityByName(city, country)), signal)
  return requestWeather({ city, country }, { signal })
}

export function getWeatherByCoords(lat, lon, { signal } = {}) {
  if (USE_MOCKS) return resolveAfterDelay(() => toWeather(findNearestCity(lat, lon)), signal)
  return requestWeather({ lat, lon }, { signal })
}
