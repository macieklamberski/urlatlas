import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

// A forum of any domain is known only by its marker, so its feeds are built here but not claimed.
// The feed arguments are joined by semicolons into the one `action` value.
const feeds = [
  { key: 'board', main: '{root}?action=.xml;type=rss2;board={board}', format: 'rss' },
  { key: 'board', main: '{root}?action=.xml;type=atom;board={board}', format: 'atom' },
  { key: 'posts', main: '{root}?action=.xml;type=rss2', format: 'rss' },
  { key: 'posts', main: '{root}?action=.xml;type=atom', format: 'atom' },
] as const

const pages = [] as const

export const smf = {
  feeds: defineFeedUrls('smf', feeds),
  pages: defineUrls(pages),
} satisfies Platform
