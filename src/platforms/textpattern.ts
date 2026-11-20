import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

// A site on any host is known only by its generator tag, which a feed URL does not carry, so the
// feeds are built under the site root and never claimed.
const feeds = [
  { key: 'section', main: '{root}/rss?section={section}', format: 'rss' },
  { key: 'section', main: '{root}/atom?section={section}', format: 'atom' },
  { key: 'category', main: '{root}/rss?category={category}', format: 'rss' },
  { key: 'category', main: '{root}/atom?category={category}', format: 'atom' },
  { key: 'posts', main: '{root}/rss', format: 'rss' },
  { key: 'posts', main: '{root}/atom', format: 'atom' },
] as const

const pages = [] as const

export const textpattern = {
  feeds: defineFeedUrls('textpattern', feeds),
  pages: defineUrls(pages),
} satisfies Platform
