import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['statuspage.io'] }

// A status page on its own domain is known only by its markers, so its feeds are built here but
// not claimed.
const feeds = [
  { key: 'history', main: '{scheme}://{host}/history.rss', format: 'rss' },
  { key: 'history', main: '{scheme}://{host}/history.atom', format: 'atom' },
] as const

const pages = [] as const

export const statuspage = {
  hosts,
  feeds: defineFeedUrls('statuspage', feeds, { hosts }),
  pages: defineUrls(pages, { hosts }),
} satisfies Platform
