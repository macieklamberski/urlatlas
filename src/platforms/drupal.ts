import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

// A site runs on its own domain, under its base path, and is known only by its marker, so its
// feed is built here but not claimed.
const feeds = defineFeedUrls('drupal', [{ key: 'site', main: '{root}/rss.xml' }])

export const drupal = {
  feeds,
} satisfies Platform
