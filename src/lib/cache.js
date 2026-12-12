import { getRedis } from './redis';

const TTL_SECONDS = Number(process.env.WEATHER_CACHE_TTL) || 20 * 60;

export async function cached(key, fetcher) {
  const redis = getRedis();
  if (!redis) return fetcher();

  try {
    const hit = await redis.get(key);
    if (hit) return JSON.parse(hit);
  } catch (e) {
    console.error('Redis get failed:', e.message);
  }

  const data = await fetcher();

  try {
    await redis.set(key, JSON.stringify(data), 'EX', TTL_SECONDS);
  } catch (e) {
    console.error('Redis set failed:', e.message);
  }

  return data;
}
