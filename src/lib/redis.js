import Redis from 'ioredis';

const globalForRedis = globalThis;

export function getRedis() {
  if (!globalForRedis.redis) {
    const client = new Redis(process.env.REDIS_URL || 'redis://localhost:6379', {
      maxRetriesPerRequest: 1,
      enableOfflineQueue: false,
    });
    client.on('error', (e) => console.error('Redis error:', e.message));
    globalForRedis.redis = client;
  }
  return globalForRedis.redis;
}
