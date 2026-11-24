import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// A site of any domain is known only by its marker, so its feeds are built here but not claimed.
const feeds = feedRows([
  { key: 'posts', main: '{root}/feed.xml', format: 'atom' },
  { key: 'posts', main: '{root}/feed.json', format: 'json' },
])

// A site links its media by absolute URL under its root, as
// `https://example.com/blog/media/posts/12/cover.jpg`.
const pages = pageRows([
  { key: 'media', main: '{root}/media/website/{*}' },
  { key: 'media', main: '{root}/media/posts/{postId}/{*}', checks: { postId: digitsRegex } },
  { key: 'site', main: '{root}/{*}' },
])

export const publii = {
  feeds: defineFeedUrls('publii', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
