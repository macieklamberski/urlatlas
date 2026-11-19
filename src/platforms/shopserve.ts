import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

// A shop is known only by its marker, so its feed is built here but not claimed.
const feeds = defineFeedUrls('shopserve', [{ key: 'news', main: '{root}/hpgen/HPB/rss.xml' }])

export const shopserve = {
  feeds,
} satisfies Platform
