import { cached } from './cache';
import {
  getCityDirect,
  getCityInfo,
  getCityReverse,
  getForecast,
} from './openWeather';

function coordsKey(lat, lon) {
  return `${lat.toFixed(2)}:${lon.toFixed(2)}`;
}

export function getCurrentWeather(lat, lon) {
  return cached(`weather:coords:${coordsKey(lat, lon)}`, () =>
    getCityInfo(lat, lon)
  );
}

export function getDailyForecast(lat, lon) {
  return cached(`forecast:coords:${coordsKey(lat, lon)}`, () =>
    getForecast(lat, lon)
  );
}

export async function getWeatherByCoords(lat, lon) {
  const [weather, place] = await Promise.all([
    getCurrentWeather(lat, lon),
    cached(`geo:reverse:${coordsKey(lat, lon)}`, () =>
      getCityReverse(lat, lon)
    ),
  ]);
  return { city: place.city, country: place.country, ...weather };
}

export function getWeatherByCity(city, country) {
  const key = `weather:city:${city.toLowerCase()}:${country}`;
  return cached(key, async () => {
    const place = await getCityDirect(city, country);
    const weather = await getCityInfo(place.lat, place.lon);
    return { city: place.city, country: place.country, ...weather };
  });
}
