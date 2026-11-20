import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

// An instance is known only by its markup, so its feeds are built on the page's origin and claimed
// on no host.
const feeds = [
  { key: 'posts', main: '{root}/users/{username}/feed.atom', format: 'atom' },
  { key: 'posts', main: '{root}/users/{username}/feed.rss', format: 'rss' },
] as const

const pages = [] as const

export const pleroma = {
  feeds: defineFeedUrls('pleroma', feeds),
  pages: defineUrls(pages),
} satisfies Platform
