import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

// An instance of any domain is known only by its marker, so its feed is built here but not
// claimed. The root holds the sub-path the instance is mounted under.
const feeds = [{ key: 'posts', main: '{root}/{user}.rss' }] as const

const pages = [] as const

export const snac = {
  feeds: defineFeedUrls('snac', feeds),
  pages: defineUrls(pages),
} satisfies Platform
