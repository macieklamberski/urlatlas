import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenants: ['nethouse.ru', 'nethouse.me'] }

const feeds = feedRows([
  { key: 'news', main: '{scheme}://{host}/posts/rss' },
  { key: 'articles', main: '{scheme}://{host}/articles/rss' },
])

const pages = pageRows([])

export const nethouse = {
  hosts,
  feeds: defineFeedUrls('nethouse', feeds, { hosts }),
  pages: definePageUrls(pages, { hosts }),
} satisfies Platform
