import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

// Mobilizon is self-hosted and known only by its page marker, so nothing in a feed URL names it
// and the table only builds.
const feeds = feedRows([
  { key: 'group', main: '{root}/@{group}/feed/atom' },
  { key: 'instance', main: '{root}/feed/instance/atom' },
])

const pages = pageRows([])

export const mobilizon = {
  feeds: defineFeedUrls('mobilizon', feeds),
  pages: defineUrls(pages),
} satisfies Platform
