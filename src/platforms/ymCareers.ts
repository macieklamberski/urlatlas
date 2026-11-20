import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

// A board runs on its own domain and is known only by its headers, so its feeds are built here but
// not claimed. The feed is the list's own path with `display=rss` in front of the page's query.
const feeds = defineFeedUrls('ym-careers', [
  { key: 'search', main: '{root}?display=rss&{query}' },
  { key: 'browse', main: '{root}?display=rss&{query}' },
])

export const ymCareers = {
  feeds,
} satisfies Platform
