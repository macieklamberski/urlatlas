import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// An instance is known only by its markup, so its feeds are built on the page's origin and claimed
// on no host.
const feeds = feedRows([
  { key: 'posts', main: '{root}/users/{username}/feed.atom', format: 'atom' },
  { key: 'posts', main: '{root}/users/{username}/feed.rss', format: 'rss' },
])

// The frontend serves the same profile at `/users/{username}`, `/@{username}` and `/{username}`.
const pages = pageRows([
  { key: 'profile', main: '{root}/users/{username}/{*}' },
  { key: 'profile', main: '{root}/@{username}' },
  { key: 'profile', main: '{root}/{username}' },
])

export const pleroma = {
  feeds: defineFeedUrls('pleroma', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
