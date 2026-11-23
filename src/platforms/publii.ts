import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

// A site of any domain is known only by its marker, so its feeds are built here but not claimed.
const feeds = feedRows([
  { key: 'posts', main: '{root}/feed.xml', format: 'atom' },
  { key: 'posts', main: '{root}/feed.json', format: 'json' },
])

const pages = pageRows([])

export const publii = {
  feeds: defineFeedUrls('publii', feeds),
  pages: defineUrls(pages),
} satisfies Platform
