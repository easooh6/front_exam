import catalog from '@/src/data/cities.json';
import { getCurrentWeather } from './weatherService';

function toCatalogWeather({ temperature, humidity, pressure, description, icon }) {
  return { temperature, humidity, pressure, description, icon };
}

async function withWeather(city) {
  const weather = await getCurrentWeather(city.lat, city.lon);
  return { ...city, weather: toCatalogWeather(weather) };
}

export async function getCitiesWithWeather() {
  const results = await Promise.allSettled(catalog.map(withWeather));
  const failures = results.filter((r) => r.status === 'rejected');
  failures.forEach((r) => console.error('City weather failed:', r.reason));

  if (failures.length === results.length) throw failures[0].reason;
  return results.filter((r) => r.status === 'fulfilled').map((r) => r.value);
}
