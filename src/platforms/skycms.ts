import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

// A site is known only by its marker, so its feed is built here but not claimed.
const feeds = defineFeedUrls('skycms', [
  { key: 'page', main: '{root}/rss/{pageId}/{slug}.html', format: 'rss' },
])

export const skycms = {
  feeds,
} satisfies Platform
