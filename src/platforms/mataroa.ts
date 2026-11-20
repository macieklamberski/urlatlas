import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['mataroa.blog'] }

const feeds = [{ key: 'blog', main: '{scheme}://{host}/rss/' }] as const

const pages = [] as const

export const mataroa = {
  hosts,
  feeds: defineFeedUrls('mataroa', feeds, { hosts }),
  pages: defineUrls(pages, { hosts }),
} satisfies Platform
