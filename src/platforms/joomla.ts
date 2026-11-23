import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// A site runs on its own domain and is known only by its marker, so its feeds are built here but
// not claimed. The feed is the view's own URL with the feed format in its query, and a view
// without search-engine friendly URLs passes the routing parameters that name it.
const feeds = feedRows([
  { key: 'view', main: '{root}?{query}&format=feed&type=rss', format: 'rss' },
  { key: 'view', main: '{root}?format=feed&type=rss', format: 'rss' },
  { key: 'view', main: '{root}?{query}&format=feed&type=atom', format: 'atom' },
  { key: 'view', main: '{root}?format=feed&type=atom', format: 'atom' },
])

const pages = pageRows([])

export const joomla = {
  feeds: defineFeedUrls('joomla', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
