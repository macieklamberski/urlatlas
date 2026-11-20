import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

// A site is self-hosted on any domain, so the table only builds its feeds. The site root has no
// path to suffix, so its feed is `/.rss`.
const feeds = [
  { key: 'page', main: '{root}/{path*}.rss', format: 'rss' },
  { key: 'page', main: '{root}/.rss', format: 'rss' },
  { key: 'page', main: '{root}/{path*}.atom', format: 'atom' },
  { key: 'page', main: '{root}/.atom', format: 'atom' },
] as const

const pages = [] as const

export const grav = {
  feeds: defineFeedUrls('grav', feeds),
  pages: defineUrls(pages),
} satisfies Platform
