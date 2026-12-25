import type { APIRoute } from 'astro';
import { createRssFeed } from '@/modules/blog/infrastructure/rss-feed';

export const GET: APIRoute = (context) => createRssFeed('en', context);
