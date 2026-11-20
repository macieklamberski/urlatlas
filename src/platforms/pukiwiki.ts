import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

// A wiki of any domain is known only by its marker, so its feed is built here but not claimed. A
// wiki served from its directory names no script in its URLs.
const feeds = feedRows([
  { key: 'recent-changes', main: '{root}/{script}?cmd=rss' },
  { key: 'recent-changes', main: '{root}/?cmd=rss' },
])

const pages = pageRows([])

export const pukiwiki = {
  feeds: defineFeedUrls('pukiwiki', feeds),
  pages: defineUrls(pages),
} satisfies Platform
