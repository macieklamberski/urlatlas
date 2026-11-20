import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

// An agency site runs on its own domain, so the table only builds its feed.
const feeds = defineFeedUrls('real-estate-india', [
  { key: 'properties', main: '{root}/property.rss' },
])

export const realEstateIndia = {
  feeds,
} satisfies Platform
