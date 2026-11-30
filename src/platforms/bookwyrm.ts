import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// A shelf is listed under one of two route words, which its feed keeps.
const shelfSectionRegex = /^(?:shelf|books)$/

const checks = { section: shelfSectionRegex }

// An instance runs on its own domain and is known only by its marker, so its feeds are built here
// but not claimed.
const feeds = feedRows([
  { key: 'shelf', main: '{scheme}://{host}{/base*}/user/{username}/{section}/{shelf}/rss' },
  { key: 'activity', main: '{scheme}://{host}{/base*}/user/{username}/rss' },
  { key: 'reviews', main: '{scheme}://{host}{/base*}/user/{username}/rss-reviews' },
  { key: 'quotes', main: '{scheme}://{host}{/base*}/user/{username}/rss-quotes' },
  { key: 'comments', main: '{scheme}://{host}{/base*}/user/{username}/rss-comments' },
])

// Every other page under a user reads as that user.
const pages = pageRows([
  { key: 'shelf', main: '{scheme}://{host}{/base*}/user/{username}/{section}/{shelf}{/tail*}' },
  { key: 'user', main: '{scheme}://{host}{/base*}/user/{username}{/tail*}' },
])

export const bookwyrm = {
  feeds: defineFeedUrls('bookwyrm', feeds, { checks, lenient: { trailingSlash: true } }),
  pages: definePageUrls(pages, { checks }),
} satisfies Platform
