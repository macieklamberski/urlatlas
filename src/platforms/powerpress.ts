import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

// A site of any domain is known only by its marker, so its feed is built here but not claimed.
const feeds = defineFeedUrls('powerpress', [{ key: 'podcast', main: '{root}/feed/podcast/' }])

export const powerpress = {
  feeds,
} satisfies Platform
