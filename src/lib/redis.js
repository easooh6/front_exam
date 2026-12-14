import Redis from 'ioredis';

const globalForRedis = globalThis;

export function getRedis() {
  const url = process.env.REDIS_URL;
  if (!url) return null;

  if (!globalForRedis.redis) {
    const client = new Redis(url, {
      maxRetriesPerRequest: 1,
      enableOfflineQueue: false,
    });
    client.on('error', (e) => console.error('Redis error:', e.message));
    globalForRedis.redis = client;
  }
  return globalForRedis.redis;
}
