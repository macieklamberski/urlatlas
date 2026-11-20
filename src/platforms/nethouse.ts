import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['nethouse.ru', 'nethouse.me'] }

const feeds = [
  { key: 'news', main: '{scheme}://{host}/posts/rss' },
  { key: 'articles', main: '{scheme}://{host}/articles/rss' },
] as const

const pages = [] as const

export const nethouse = {
  hosts,
  feeds: defineFeedUrls('nethouse', feeds, { hosts }),
  pages: defineUrls(pages, { hosts }),
} satisfies Platform
