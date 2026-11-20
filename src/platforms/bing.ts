import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['bing.com', 'cn.bing.com', 'www.bing.com'] }

// Web and news search answer with RSS when `format=rss` is set.
const feeds = [
  // Removal candidate: a feed of the reader's own search.
  { key: 'search', main: '{scheme}://{host}/search?q={query}&format=rss' },
  // Removal candidate: a feed of the reader's own search.
  { key: 'news', main: '{scheme}://{host}/news/search?q={query}&format=rss' },
] as const

const pages = [] as const

export const bing = {
  hosts,
  feeds: defineFeedUrls('bing', feeds, { hosts }),
  pages: defineUrls(pages, { hosts }),
} satisfies Platform
