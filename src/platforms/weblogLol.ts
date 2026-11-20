import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['weblog.lol'] }

const feeds = [
  { key: 'posts', main: '{scheme}://{host}/rss.xml', format: 'rss' },
  { key: 'posts', main: '{scheme}://{host}/atom.xml', format: 'atom' },
  { key: 'posts', main: '{scheme}://{host}/feed.json', format: 'json' },
] as const

const pages = [] as const

export const weblogLol = {
  hosts,
  feeds: defineFeedUrls('weblog-lol', feeds, { hosts }),
  pages: defineUrls(pages, { hosts }),
} satisfies Platform
