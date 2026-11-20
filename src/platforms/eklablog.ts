import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['eklablog.com'] }

// A blog off the domains is known only by its marker, so its feeds are built here but not claimed.
const feeds = [
  { key: 'posts', main: '{scheme}://{host}/rss' },
  { key: 'comments', main: '{scheme}://{host}/rss/comments' },
] as const

const pages = [] as const

export const eklablog = {
  hosts,
  feeds: defineFeedUrls('eklablog', feeds, { hosts }),
  pages: defineUrls(pages, { hosts }),
} satisfies Platform
