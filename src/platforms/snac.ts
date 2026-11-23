import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// An instance of any domain is known only by its marker, so its feed is built here but not
// claimed. The root holds the sub-path the instance is mounted under.
const feeds = feedRows([{ key: 'posts', main: '{root}/{user}.rss' }])

const pages = pageRows([])

export const snac = {
  feeds: defineFeedUrls('snac', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
