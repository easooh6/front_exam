import { pickDailyPoints } from './dailyForecast';

const REQUEST_TIMEOUT_MS = 10_000;

export class WeatherApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'WeatherApiError';
    this.status = status;
  }
}

export class GeoNotFoundError extends WeatherApiError {
  constructor(message = 'Location not found') {
    super(message, 404);
    this.name = 'GeoNotFoundError';
  }
}

export class WeatherApiClientError extends WeatherApiError {
  constructor(message) {
    super(message, 502);
    this.name = 'WeatherApiClientError';
  }
}

export class WeatherApiTimeoutError extends WeatherApiError {
  constructor(message) {
    super(message, 504);
    this.name = 'WeatherApiTimeoutError';
  }
}

function getConfig() {
  const baseUrl = process.env.WEATHER_URL || 'http://api.openweathermap.org';
  const apiKey = process.env.WEATHER_API;
  if (!apiKey) {
    throw new Error('WEATHER_API env variable is not set');
  }
  return { baseUrl, apiKey };
}

async function request(path, params, label) {
  const { baseUrl, apiKey } = getConfig();
  const url = new URL(path, baseUrl);
  Object.entries({ ...params, appid: apiKey }).forEach(([k, v]) =>
    url.searchParams.set(k, String(v))
  );

  let response;
  try {
    response = await fetch(url, {
      cache: 'no-store',
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch (e) {
    if (e.name === 'TimeoutError' || e.name === 'AbortError') {
      throw new WeatherApiTimeoutError(`Timeout while getting ${label}`);
    }
    throw new WeatherApiClientError(`Failed to get ${label}: ${e.message}`);
  }

  if (!response.ok) {
    throw new WeatherApiClientError(
      `Failed to get ${label}: ${response.status} ${response.statusText}`
    );
  }
  return response.json();
}

function getCondition({ weather }) {
  const [condition] = weather ?? [];
  return {
    description: condition?.description ?? null,
    icon: condition?.icon ?? null,
  };
}

function toForecastDay(point) {
  return { dt: point.dt, temperature: point.main.temp, ...getCondition(point) };
}

export async function getCityDirect(city, countryCode, limit = 1) {
  const data = await request(
    '/geo/1.0/direct',
    { q: `${city},${countryCode}`, limit },
    'city direct'
  );
  if (!Array.isArray(data) || data.length === 0) throw new GeoNotFoundError();
  const [place] = data;
  return {
    lat: place.lat,
    lon: place.lon,
    city: place.name,
    country: place.country,
  };
}

export async function getCityReverse(lat, lon) {
  const data = await request('/geo/1.0/reverse', { lat, lon }, 'city reverse');
  const [place] = Array.isArray(data) ? data : [];
  return { city: place?.name ?? null, country: place?.country ?? null };
}

export async function getCityInfo(lat, lon) {
  const data = await request(
    '/data/2.5/weather',
    { lat, lon, units: 'metric' },
    'city info'
  );
  return {
    latitude: data.coord.lat,
    longitude: data.coord.lon,
    temperature: data.main.temp,
    humidity: data.main.humidity,
    pressure: data.main.pressure,
    ...getCondition(data),
  };
}

export async function getForecast(lat, lon) {
  const data = await request(
    '/data/2.5/forecast',
    { lat, lon, units: 'metric' },
    'forecast'
  );
  return pickDailyPoints(data.list, data.city.timezone).map(toForecastDay);
}
