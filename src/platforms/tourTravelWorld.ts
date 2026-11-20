import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

// A travel agency site runs on its own domain, so the table only builds its feed.
const feeds = defineFeedUrls('tour-travel-world', [
  { key: 'tour-packages', main: '{root}/tour-packages.rss' },
])

export const tourTravelWorld = {
  feeds,
} satisfies Platform
