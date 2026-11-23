import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenants: ['bigcartel.com'] }

// A store on its own domain is known only by its markers, so its feed is built but not claimed.
const feeds = feedRows([
  { key: 'products', main: '{scheme}://{host}/products.rss' },
  { key: 'products', main: '{scheme}://{host}/products.xml' },
])

const pages = pageRows([])

export const bigCartel = {
  hosts,
  feeds: defineFeedUrls('big-cartel', feeds, { hosts }),
  pages: definePageUrls(pages, { hosts }),
} satisfies Platform
