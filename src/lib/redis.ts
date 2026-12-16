import { Redis } from '@upstash/redis'

let cachedRedis: Redis | null | undefined

/**
 * 统一获取 Upstash Redis / Vercel KV 客户端。
 * 同时兼容 UPSTASH_REDIS_REST_* 与 KV_REST_API_* 两套环境变量，
 * 避免 Redis.fromEnv() 与 isVercelEnvironment() 判断不一致导致线上 500。
 */
export function getRedisClient(): Redis | null {
  if (cachedRedis !== undefined) {
    return cachedRedis
  }

  const url =
    process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || ''
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || ''

  if (!url || !token) {
    cachedRedis = null
    return null
  }

  cachedRedis = new Redis({ url, token })
  return cachedRedis
}

export function isRedisAvailable(): boolean {
  return getRedisClient() !== null
}
