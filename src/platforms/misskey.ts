import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// Misskey is self-hosted and known only by its page marker, so nothing in a feed URL names it and
// the table only builds.
const feeds = feedRows([
  { key: 'posts', main: '{root}/@{username}.atom', format: 'atom' },
  { key: 'posts', main: '{root}/@{username}.rss', format: 'rss' },
  { key: 'posts', main: '{root}/@{username}.json', format: 'json' },
])

const pages = pageRows([])

export const misskey = {
  feeds: defineFeedUrls('misskey', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
