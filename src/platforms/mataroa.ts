import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['mataroa.blog'] }

const feeds = feedRows([{ key: 'blog', main: '{scheme}://{host}/rss/' }])

const pages = pageRows([])

export const mataroa = {
  hosts,
  feeds: defineFeedUrls('mataroa', feeds, { hosts }),
  pages: defineUrls(pages, { hosts }),
} satisfies Platform
