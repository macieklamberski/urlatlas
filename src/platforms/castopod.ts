import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

// An install runs on its own domain, under the root its stylesheet names, and is known only by its
// marker, so its feed is built here but not claimed.
const feeds = [{ key: 'podcast', main: '{root}/@{handle}/feed.xml' }] as const

const pages = [] as const

export const castopod = {
  feeds: defineFeedUrls('castopod', feeds),
  pages: defineUrls(pages),
} satisfies Platform
