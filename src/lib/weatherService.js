import { cached } from './cache';
import { getCityDirect, getCityInfo, getCityReverse } from './openWeather';

export function getWeatherByCoords(lat, lon) {
  const key = `weather:coords:${lat.toFixed(2)}:${lon.toFixed(2)}`;
  return cached(key, async () => {
    const [weather, place] = await Promise.all([
      getCityInfo(lat, lon),
      getCityReverse(lat, lon),
    ]);
    return { city: place.city, country: place.country, ...weather };
  });
}

export function getWeatherByCity(city, country) {
  const key = `weather:city:${city.toLowerCase()}:${country}`;
  return cached(key, async () => {
    const place = await getCityDirect(city, country);
    const weather = await getCityInfo(place.lat, place.lon);
    return { city: place.city, country: place.country, ...weather };
  });
}
