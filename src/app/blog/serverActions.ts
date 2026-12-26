'use server';

import { Redis } from '@upstash/redis';

export async function createView(postSlug: string): Promise<void> {
  // Local and preview builds share the production Redis
  if (process.env.VERCEL_ENV !== 'production') return;
  await Redis.fromEnv().incr(`post_views:${postSlug}`);
}
