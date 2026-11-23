import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

// Unverified: cn.bing.com redirects to www.bing.com outside China, so its feed was never read.
const hosts = { exact: ['bing.com', 'cn.bing.com', 'www.bing.com'] }

// Web and news search answer with RSS when `format=rss` is set.
const feeds = feedRows([
  // Removal candidate: a feed of the reader's own search.
  { key: 'search', main: '{scheme}://{host}/search?q={query}&format=rss' },
  // Removal candidate: a feed of the reader's own search.
  { key: 'news', main: '{scheme}://{host}/news/search?q={query}&format=rss' },
])

const pages = pageRows([
  { key: 'search', main: '{scheme}://{host}/search?q={query}' },
  { key: 'news', main: '{scheme}://{host}/news/search?q={query}' },
])

export const bing = {
  hosts,
  feeds: defineFeedUrls('bing', feeds, { hosts }),
  pages: defineUrls(pages, { hosts, isFallThrough: true }),
} satisfies Platform
