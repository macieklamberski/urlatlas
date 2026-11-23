import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// An instance is self-hosted on any domain, so the table only builds its feeds.
const feeds = feedRows([
  { key: 'tag', main: '{root}/feed/rss/tag/{tag}' },
  { key: 'place', main: '{root}/feed/rss/place/{place}' },
  { key: 'collection', main: '{root}/feed/rss/collection/{collection}' },
  { key: 'site', main: '{root}/feed/rss' },
])

const pages = pageRows([])

export const gancio = {
  feeds: defineFeedUrls('gancio', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
