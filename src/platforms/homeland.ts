import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// A forum is self-hosted on any domain, so the table only builds its feeds.
const feeds = feedRows([
  { key: 'node', main: '{root}/topics/node{node}/feed' },
  { key: 'topics', main: '{root}/topics/feed' },
])

const pages = pageRows([])

export const homeland = {
  feeds: defineFeedUrls('homeland', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
