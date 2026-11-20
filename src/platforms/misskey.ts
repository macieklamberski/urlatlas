import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

// Misskey is self-hosted and known only by its page marker, so nothing in a feed URL names it and
// the table only builds.
const feeds = [
  { key: 'posts', main: '{root}/@{username}.atom', format: 'atom' },
  { key: 'posts', main: '{root}/@{username}.rss', format: 'rss' },
  { key: 'posts', main: '{root}/@{username}.json', format: 'json' },
] as const

const pages = [] as const

export const misskey = {
  feeds: defineFeedUrls('misskey', feeds),
  pages: defineUrls(pages),
} satisfies Platform
