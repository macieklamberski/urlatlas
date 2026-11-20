import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

// A shop is known only by its marker, so its feed is built here but not claimed.
const feeds = [{ key: 'news', main: '{root}/hpgen/HPB/rss.xml' }] as const

const pages = [] as const

export const shopserve = {
  feeds: defineFeedUrls('shopserve', feeds),
  pages: defineUrls(pages),
} satisfies Platform
