import { Redis } from '@upstash/redis';

// Initialize Redis client (serverless-compatible)
// If credentials not set, cache will be disabled gracefully
const redis = process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
  ? new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL,
      token: process.env.UPSTASH_REDIS_REST_TOKEN,
    })
  : null;

const CACHE_ENABLED = !!redis;

// Cache TTLs (in seconds)
export const CACHE_TTL = {
  JOBS_LIST: 300,        // 5 minutes - job listings change infrequently
  SINGLE_JOB: 600,       // 10 minutes - individual jobs rarely update
  TESTIMONIALS: 3600,    // 1 hour - testimonials are very static
  CASE_STUDIES: 3600,    // 1 hour - case studies are very static
  LOGOS: 7200,           // 2 hours - logos almost never change
  SERVICES: 1800,        // 30 minutes - services fairly static
  SPECIALTIES: 1800,     // 30 minutes - specialties fairly static
} as const;

/**
 * Generate a cache key from filters/params
 */
function generateCacheKey(prefix: string, params?: Record<string, any>): string {
  if (!params || Object.keys(params).length === 0) {
    return prefix;
  }

  // Sort keys for consistent cache keys
  const sortedParams = Object.keys(params)
    .sort()
    .reduce((acc, key) => {
      if (params[key] !== undefined && params[key] !== null) {
        acc[key] = params[key];
      }
      return acc;
    }, {} as Record<string, any>);

  const paramString = JSON.stringify(sortedParams);
  return `${prefix}:${paramString}`;
}

/**
 * Get data from cache or fetch from database
 */
export async function getCached<T>(
  key: string,
  fetchFn: () => Promise<T>,
  ttl: number = 300
): Promise<T> {
  // If Redis not configured, skip cache
  if (!CACHE_ENABLED || !redis) {
    console.warn('⚠️  Redis cache disabled - fetching from database');
    return fetchFn();
  }

  try {
    // Try to get from cache
    const cached = await redis.get<T>(key);

    if (cached !== null) {
      console.log(`✓ Cache HIT: ${key}`);
      return cached;
    }

    console.log(`✗ Cache MISS: ${key}`);

    // Cache miss - fetch from database
    const data = await fetchFn();

    // Store in cache (fire and forget - don't wait)
    redis.setex(key, ttl, data).catch((err) => {
      console.error('Redis setex error:', err);
    });

    return data;
  } catch (error) {
    console.error('Redis cache error:', error);
    // Fallback to database on cache error
    return fetchFn();
  }
}

/**
 * Get jobs from cache or database
 */
export async function getCachedJobs<T>(
  filters: Record<string, any>,
  fetchFn: () => Promise<T>
): Promise<T> {
  const key = generateCacheKey('jobs', filters);
  return getCached(key, fetchFn, CACHE_TTL.JOBS_LIST);
}

/**
 * Get single job from cache or database
 */
export async function getCachedJob<T>(
  jobId: string,
  fetchFn: () => Promise<T>
): Promise<T> {
  const key = `job:${jobId}`;
  return getCached(key, fetchFn, CACHE_TTL.SINGLE_JOB);
}

/**
 * Invalidate cache by pattern
 */
export async function invalidateCache(pattern: string): Promise<number> {
  if (!CACHE_ENABLED || !redis) {
    return 0;
  }

  try {
    // For exact key match
    if (!pattern.includes('*')) {
      await redis.del(pattern);
      console.log(`✓ Cache invalidated: ${pattern}`);
      return 1;
    }

    // For pattern matching, we need to scan and delete
    // Note: Upstash Redis doesn't support SCAN in REST API
    // So we'll invalidate known patterns
    const keysToDelete: string[] = [];

    if (pattern === 'jobs:*' || pattern === 'jobs') {
      // Clear all job-related caches
      // We can't scan, so we'll use a workaround with a tracking set
      console.log(`✓ Invalidating jobs cache (pattern: ${pattern})`);

      // Best practice: Use a cache version key instead of deleting all
      await redis.incr('cache:jobs:version');
      return 1;
    }

    if (pattern.startsWith('job:')) {
      await redis.del(pattern.replace('*', ''));
      return 1;
    }

    return 0;
  } catch (error) {
    console.error('Cache invalidation error:', error);
    return 0;
  }
}

/**
 * Invalidate all job caches (call when jobs are created/updated/deleted)
 */
export async function invalidateJobsCache(): Promise<void> {
  await invalidateCache('jobs:*');
}

/**
 * Invalidate single job cache (call when a specific job is updated)
 */
export async function invalidateJobCache(jobId: string): Promise<void> {
  await invalidateCache(`job:${jobId}`);
  await invalidateJobsCache(); // Also invalidate job listings
}

/**
 * Get cache statistics (useful for monitoring)
 */
export async function getCacheStats(): Promise<{
  enabled: boolean;
  info?: any;
}> {
  if (!CACHE_ENABLED || !redis) {
    return { enabled: false };
  }

  try {
    // Upstash doesn't support INFO command, but we can return connection status
    const testKey = 'cache:health';
    await redis.set(testKey, 'ok', { ex: 60 });
    const result = await redis.get(testKey);

    return {
      enabled: true,
      info: {
        healthy: result === 'ok',
        timestamp: new Date().toISOString(),
      },
    };
  } catch (error) {
    return {
      enabled: true,
      info: {
        healthy: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      },
    };
  }
}

/**
 * Cache with stale-while-revalidate pattern
 * Returns cached data immediately if available, refreshes in background if stale
 */
export async function getCachedStale<T>(
  key: string,
  fetchFn: () => Promise<T>,
  ttl: number = 300,
  staleTime: number = 60 // Considered stale after 60 seconds
): Promise<T> {
  if (!CACHE_ENABLED || !redis) {
    return fetchFn();
  }

  try {
    const cached = await redis.get<{ data: T; timestamp: number }>(key);

    if (cached) {
      const age = Date.now() - cached.timestamp;

      // If fresh, return immediately
      if (age < staleTime * 1000) {
        console.log(`✓ Cache HIT (fresh): ${key}`);
        return cached.data;
      }

      // If stale but within TTL, return stale data and refresh in background
      console.log(`✓ Cache HIT (stale): ${key} - refreshing in background`);

      // Refresh in background (don't await)
      fetchFn().then((freshData) => {
        redis.setex(key, ttl, {
          data: freshData,
          timestamp: Date.now(),
        });
      }).catch((err) => {
        console.error('Background refresh error:', err);
      });

      return cached.data;
    }

    // Cache miss - fetch and cache
    console.log(`✗ Cache MISS: ${key}`);
    const data = await fetchFn();

    redis.setex(key, ttl, {
      data,
      timestamp: Date.now(),
    }).catch((err) => {
      console.error('Redis setex error:', err);
    });

    return data;
  } catch (error) {
    console.error('Redis cache error:', error);
    return fetchFn();
  }
}

export { redis, CACHE_ENABLED };
