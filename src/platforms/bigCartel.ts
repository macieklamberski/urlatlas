import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['bigcartel.com'] }

// A store on its own domain is known only by its markers, so its feed is built but not claimed.
const feeds = [
  { key: 'products', main: '{scheme}://{host}/products.rss' },
  { key: 'products', main: '{scheme}://{host}/products.xml' },
] as const

const pages = [] as const

export const bigCartel = {
  hosts,
  feeds: defineFeedUrls('big-cartel', feeds, { hosts }),
  pages: defineUrls(pages, { hosts }),
} satisfies Platform
