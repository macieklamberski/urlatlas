import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

// An instance is self-hosted on any domain, so the table only builds its feeds.
const feeds = defineFeedUrls('gancio', [
  { key: 'tag', main: '{root}/feed/rss/tag/{tag}' },
  { key: 'place', main: '{root}/feed/rss/place/{place}' },
  { key: 'collection', main: '{root}/feed/rss/collection/{collection}' },
  { key: 'site', main: '{root}/feed/rss' },
])

export const gancio = {
  feeds,
} satisfies Platform
