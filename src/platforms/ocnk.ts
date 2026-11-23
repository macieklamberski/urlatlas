import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenants: ['ocnk.net'] }

// A shop on its own domain is known only by its markers, so its feed is built but not claimed.
const feeds = feedRows([{ key: 'products', main: '{scheme}://{host}/rss/rss.php', format: 'rdf' }])

const pages = pageRows([])

export const ocnk = {
  hosts,
  feeds: defineFeedUrls('ocnk', feeds, { hosts }),
  pages: definePageUrls(pages, { hosts }),
} satisfies Platform
