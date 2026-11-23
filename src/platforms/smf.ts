import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// A forum of any domain is known only by its marker, so its feeds are built here but not claimed.
// The feed arguments are joined by semicolons into the one `action` value.
const feeds = feedRows([
  { key: 'board', main: '{root}?action=.xml;type=rss2;board={board}', format: 'rss' },
  { key: 'board', main: '{root}?action=.xml;type=atom;board={board}', format: 'atom' },
  { key: 'posts', main: '{root}?action=.xml;type=rss2', format: 'rss' },
  { key: 'posts', main: '{root}?action=.xml;type=atom', format: 'atom' },
])

const pages = pageRows([])

export const smf = {
  feeds: defineFeedUrls('smf', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
