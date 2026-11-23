import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// A pod runs on its own domain and is known only by its marker, so its feed is built here but not
// claimed.
const feeds = feedRows([{ key: 'posts', main: '{root}/public/{username}.atom' }])

const pages = pageRows([])

export const diaspora = {
  feeds: defineFeedUrls('diaspora', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
