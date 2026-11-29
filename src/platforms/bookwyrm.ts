import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// An instance runs on its own domain and is known only by its marker, so its feeds are built here
// but not claimed.
const feeds = feedRows([
  { key: 'shelf', main: '{scheme}://{host}{/base*}/user/{username}/{section}/{shelf}/rss' },
  { key: 'activity', main: '{scheme}://{host}{/base*}/user/{username}/rss' },
  { key: 'reviews', main: '{scheme}://{host}{/base*}/user/{username}/rss-reviews' },
  { key: 'quotes', main: '{scheme}://{host}{/base*}/user/{username}/rss-quotes' },
  { key: 'comments', main: '{scheme}://{host}{/base*}/user/{username}/rss-comments' },
])

const pages = pageRows([])

export const bookwyrm = {
  feeds: defineFeedUrls('bookwyrm', feeds, { lenient: { trailingSlash: true } }),
  pages: definePageUrls(pages),
} satisfies Platform
