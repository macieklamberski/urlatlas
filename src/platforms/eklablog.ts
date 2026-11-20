import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['eklablog.com'] }

// A blog off the domains is known only by its marker, so its feeds are built here but not claimed.
const feeds = feedRows([
  { key: 'posts', main: '{scheme}://{host}/rss' },
  { key: 'comments', main: '{scheme}://{host}/rss/comments' },
])

const pages = pageRows([])

export const eklablog = {
  hosts,
  feeds: defineFeedUrls('eklablog', feeds, { hosts }),
  pages: defineUrls(pages, { hosts }),
} satisfies Platform
