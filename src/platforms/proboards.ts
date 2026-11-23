import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenants: ['proboards.com', 'freeforums.net', 'boards.net'] }

// A forum on its own domain is known only by its markers, so its feed is built but not claimed.
const feeds = feedRows([{ key: 'posts', main: '{scheme}://{host}/rss/public' }])

const pages = pageRows([])

export const proboards = {
  hosts,
  feeds: defineFeedUrls('proboards', feeds, { hosts }),
  pages: definePageUrls(pages, { hosts }),
} satisfies Platform
