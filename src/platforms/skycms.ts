import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

// A site is known only by its marker, so its feed is built here but not claimed.
const feeds = feedRows([{ key: 'page', main: '{root}/rss/{pageId}/{slug}.html', format: 'rss' }])

const pages = pageRows([])

export const skycms = {
  feeds: defineFeedUrls('skycms', feeds),
  pages: defineUrls(pages),
} satisfies Platform
