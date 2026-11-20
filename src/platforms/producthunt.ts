import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['producthunt.com', 'www.producthunt.com'] }

// The feed narrows to one topic under `category`, which takes the slug of a /topics/ page.
const feeds = [
  { key: 'products', main: 'https://www.producthunt.com/feed' },
  { key: 'category', main: 'https://www.producthunt.com/feed?category={category}' },
] as const

const pages = [] as const

export const producthunt = {
  hosts,
  feeds: defineFeedUrls('producthunt', feeds),
  pages: defineUrls(pages),
} satisfies Platform
