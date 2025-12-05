import Redis from "ioredis";
import { logger } from "./logger";

// Resolve Redis URL from common env names (Railway may set REDIS_URL or REDIS_TLS_URL)
const redisUrl = process.env.REDIS_URL || process.env.REDIS_TLS_URL || "redis://127.0.0.1:6379";

let redis: Redis | null = null;

// Rate-limit repetitive error logs to avoid noisy deploy logs
let lastRedisErrorLog = 0;
const REDIS_LOG_THROTTLE_MS = 10_000; // 10s

try {
  const isTls = String(redisUrl).startsWith("rediss://") || process.env.REDIS_FORCE_TLS === "true";

  const options: Redis.RedisOptions = {
    retryStrategy: (times) => Math.min(times * 100, 2000),
    maxRetriesPerRequest: null,
  };

  if (isTls) {
    options.tls = {
      rejectUnauthorized: process.env.REDIS_TLS_REJECT_UNAUTHORIZED !== "false",
    } as any;
  }

  redis = new Redis(redisUrl, options);

  redis.on("error", (err) => {
    const now = Date.now();
    if (now - lastRedisErrorLog > REDIS_LOG_THROTTLE_MS) {
      lastRedisErrorLog = now;
      logger.warn({ error: err }, "Redis connection error (throttled)");
    } else {
      logger.debug({ error: err }, "Redis connection error (suppressed)");
    }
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