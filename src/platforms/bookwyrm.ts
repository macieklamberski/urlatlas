import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

// An instance runs on its own domain and is known only by its marker, so its feeds are built here
// but not claimed.
const feeds = [
  { key: 'shelf', main: '{root}/user/{username}/{section}/{shelf}/rss' },
  { key: 'activity', main: '{root}/user/{username}/rss' },
  { key: 'reviews', main: '{root}/user/{username}/rss-reviews' },
  { key: 'quotes', main: '{root}/user/{username}/rss-quotes' },
  { key: 'comments', main: '{root}/user/{username}/rss-comments' },
] as const

const pages = [] as const

export const bookwyrm = {
  feeds: defineFeedUrls('bookwyrm', feeds),
  pages: defineUrls(pages),
} satisfies Platform
