import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// A shop is known only by its marker, so its feed is built here but not claimed.
const feeds = feedRows([{ key: 'news', main: '{scheme}://{host}{/base*}/hpgen/HPB/rss.xml' }])

const pages = pageRows([])

export const shopserve = {
  feeds: defineFeedUrls('shopserve', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
