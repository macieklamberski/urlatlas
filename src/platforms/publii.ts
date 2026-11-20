import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

// A site of any domain is known only by its marker, so its feeds are built here but not claimed.
const feeds = defineFeedUrls('publii', [
  { key: 'posts', main: '{root}/feed.xml', format: 'atom' },
  { key: 'posts', main: '{root}/feed.json', format: 'json' },
])

export const publii = {
  feeds,
} satisfies Platform
