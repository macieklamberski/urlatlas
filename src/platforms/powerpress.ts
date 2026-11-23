import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

// A site of any domain is known only by its marker, so its feed is built here but not claimed.
const feeds = feedRows([{ key: 'podcast', main: '{root}/feed/podcast/' }])

const pages = pageRows([])

export const powerpress = {
  feeds: defineFeedUrls('powerpress', feeds),
  pages: defineUrls(pages),
} satisfies Platform
