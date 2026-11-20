import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

// A site of any domain is known only by its marker, so its feed is built here but not claimed.
const feeds = [{ key: 'podcast', main: '{root}/feed/podcast/' }] as const

const pages = [] as const

export const powerpress = {
  feeds: defineFeedUrls('powerpress', feeds),
  pages: defineUrls(pages),
} satisfies Platform
