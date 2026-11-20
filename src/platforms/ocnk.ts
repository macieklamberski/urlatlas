import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['ocnk.net'] }

// A shop on its own domain is known only by its markers, so its feed is built but not claimed.
const feeds = [{ key: 'products', main: '{scheme}://{host}/rss/rss.php', format: 'rdf' }] as const

const pages = [] as const

export const ocnk = {
  hosts,
  feeds: defineFeedUrls('ocnk', feeds, { hosts }),
  pages: defineUrls(pages, { hosts }),
} satisfies Platform
