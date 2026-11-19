import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

// A wiki of any domain is known only by its marker, so its feed is built here but not claimed. A
// wiki served from its directory names no script in its URLs.
const feeds = defineFeedUrls('pukiwiki', [
  { key: 'recent-changes', main: '{root}/{script}?cmd=rss' },
  { key: 'recent-changes', main: '{root}/?cmd=rss' },
])

export const pukiwiki = {
  feeds,
} satisfies Platform
