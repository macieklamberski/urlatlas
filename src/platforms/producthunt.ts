import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['producthunt.com', 'www.producthunt.com'] }

// The feed narrows to one topic under `category`, which takes the slug of a /topics/ page.
const feeds = defineFeedUrls('producthunt', [
  { key: 'products', main: 'https://www.producthunt.com/feed' },
  { key: 'category', main: 'https://www.producthunt.com/feed?category={category}' },
])

export const producthunt = {
  hosts,
  feeds,
} satisfies Platform
