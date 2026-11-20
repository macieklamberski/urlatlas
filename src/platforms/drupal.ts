import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

// A site runs on its own domain, under its base path, and is known only by its marker, so its
// feed is built here but not claimed.
const feeds = feedRows([{ key: 'site', main: '{root}/rss.xml' }])

const pages = pageRows([])

export const drupal = {
  feeds: defineFeedUrls('drupal', feeds),
  pages: defineUrls(pages),
} satisfies Platform
