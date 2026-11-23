import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// NodeBB is self-hosted and known only by its headers, so nothing in a feed URL names it and the
// table only builds, under the install root the page config names.
const feeds = feedRows([
  { key: 'topic', main: '{root}/topic/{topicId}.rss' },
  { key: 'category', main: '{root}/category/{categoryId}.rss' },
  { key: 'recent', main: '{root}/recent.rss' },
  { key: 'popular', main: '{root}/popular.rss' },
])

const pages = pageRows([])

export const nodebb = {
  feeds: defineFeedUrls('nodebb', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
