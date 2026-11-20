import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

// An instance is self-hosted on any domain, so the table only builds its feeds.
const feeds = [
  { key: 'tag', main: '{root}/feed/rss/tag/{tag}' },
  { key: 'place', main: '{root}/feed/rss/place/{place}' },
  { key: 'collection', main: '{root}/feed/rss/collection/{collection}' },
  { key: 'site', main: '{root}/feed/rss' },
] as const

const pages = [] as const

export const gancio = {
  feeds: defineFeedUrls('gancio', feeds),
  pages: defineUrls(pages),
} satisfies Platform
