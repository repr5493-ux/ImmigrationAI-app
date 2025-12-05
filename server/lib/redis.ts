import Redis from "ioredis";
import { logger } from "./logger";

const redisUrl = process.env.REDIS_URL || "redis://127.0.0.1:6379";

let redis: Redis | null = null;

try {
  redis = new Redis(redisUrl, {
    retryStrategy: (times) => {
      const delay = Math.min(times * 50, 2000);
      return delay;
    },
    maxRetriesPerRequest: null,
  });

  redis.on("error", (err) => {
    logger.error({ error: err }, "Redis connection error");
  });

  redis.on("connect", () => {
    logger.info("Redis connected");
  });

  redis.on("close", () => {
    logger.info("Redis connection closed");
  });
} catch (err) {
  logger.warn({ error: err }, "Failed to initialize Redis");
}

export async function checkRedisConnection(): Promise<boolean> {
  if (!redis) return false;
  try {
    await redis.ping();
    return true;
  } catch (error) {
    logger.warn({ error }, "Redis connection check failed");
    return false;
  }
}

// Token blacklist for logout
export async function addTokenToBlacklist(token: string, expiresIn: number): Promise<void> {
  if (!redis) return;
  try {
    await redis.setex(`blacklist:${token}`, expiresIn, "1");
  } catch (error) {
    logger.error({ error }, "Failed to add token to blacklist");
  }
}

export async function isTokenBlacklisted(token: string): Promise<boolean> {
  if (!redis) return false;
  try {
    const result = await redis.get(`blacklist:${token}`);
    return result === "1";
  } catch (error) {
    logger.error({ error }, "Failed to check token blacklist");
    return false;
  }
}

// Cache utility functions
export async function getCache<T>(key: string): Promise<T | null> {
  if (!redis) return null;
  try {
    const data = await redis.get(key);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    logger.warn({ key, error }, "Cache get failed");
    return null;
  }
}

export async function setCache<T>(
  key: string,
  value: T,
  ttl: number = 3600
): Promise<void> {
  if (!redis) return;
  try {
    await redis.setex(key, ttl, JSON.stringify(value));
  } catch (error) {
    logger.warn({ key, error }, "Cache set failed");
  }
}

export async function deleteCache(key: string): Promise<void> {
  if (!redis) return;
  try {
    await redis.del(key);
  } catch (error) {
    logger.warn({ key, error }, "Cache delete failed");
  }
}

// Graceful closure
export async function closeRedis(): Promise<void> {
  if (redis) {
    try {
      await redis.quit();
      logger.info("Redis connection closed gracefully");
    } catch (error) {
      logger.error({ error }, "Error closing Redis");
    }
  }
}

export { redis };