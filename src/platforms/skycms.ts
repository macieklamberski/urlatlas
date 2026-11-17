import type { Platform } from '../types.js'
import { definePlatformFeeds } from '../utils/feeds.js'

// A site is known only by its marker, so its feed is built here but not claimed.
const feeds = definePlatformFeeds([
  { key: 'skycms:page', template: '{root}/rss/{pageId}/{slug}.html', format: 'rss' },
])

export const skycms = {
  feeds,
} satisfies Platform
