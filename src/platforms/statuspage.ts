import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenants: ['statuspage.io'] }

// A status page on its own domain is known only by its markers, so its feeds are built here but
// not claimed.
const feeds = feedRows([
  { key: 'history', main: '{scheme}://{host}/history.rss', format: 'rss' },
  { key: 'history', main: '{scheme}://{host}/history.atom', format: 'atom' },
])

const pages = pageRows([])

export const statuspage = {
  hosts,
  feeds: defineFeedUrls('statuspage', feeds, { hosts }),
  pages: definePageUrls(pages, { hosts }),
} satisfies Platform
