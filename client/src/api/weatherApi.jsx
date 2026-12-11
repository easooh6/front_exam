import cities from '../mocks/cities.json'
import cityDetails from '../mocks/cityDetails.json'

const MOCK_DELAY_MS = 300
const NOT_FOUND_STATUS = 404
const CITY_NOT_FOUND_MESSAGE = 'City not found'
const ABORT_ERROR_NAME = 'AbortError'

export class ApiError extends Error {
  constructor(message, status) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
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
  return resolveAfterDelay(() => cities, signal)
}

export function getCity(id, { signal } = {}) {
  return resolveAfterDelay(() => ({ ...findCityById(id), forecast: cityDetails.forecast }), signal)
}

export function getWeatherByCity(city, country, { signal } = {}) {
  return resolveAfterDelay(() => toWeather(findCityByName(city, country)), signal)
}

export function getWeatherByCoords(lat, lon, { signal } = {}) {
  return resolveAfterDelay(() => toWeather(findNearestCity(lat, lon)), signal)
}
