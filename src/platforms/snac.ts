import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// An instance of any domain is known only by its marker, so its feed is built here but not
// claimed. The root holds the sub-path the instance is mounted under.
const feeds = feedRows([{ key: 'posts', main: '{root}/{user}.rss' }])

// An instance is mounted under any path. A user page is the last segment, a post sits under it at
// `/p/{id}` and a month of history at `/h/{month}.html`.
const pages = pageRows([
  { key: 'post', main: '{root}/{user}/p/{postId}' },
  { key: 'history', main: '{root}/{user}/h/{month}' },
  { key: 'user', main: '{root}/{user}' },
])

export const snac = {
  feeds: defineFeedUrls('snac', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
