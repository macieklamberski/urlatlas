import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

// A pod runs on its own domain and is known only by its marker, so its feed is built here but not
// claimed.
const feeds = feedRows([{ key: 'posts', main: '{root}/public/{username}.atom' }])

const pages = pageRows([])

export const diaspora = {
  feeds: defineFeedUrls('diaspora', feeds),
  pages: defineUrls(pages),
} satisfies Platform
