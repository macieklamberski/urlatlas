import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

// Unverified: cn.bing.com redirects to www.bing.com outside China, so its feed was never read.
const hosts = { exact: ['bing.com', 'cn.bing.com', 'www.bing.com'] }

// Web and news search answer with RSS when `format=rss` is set.
const feeds = feedRows([
  // Removal candidate: a feed of the reader's own search.
  { key: 'search', main: '{scheme}://{host}/search?format=rss&q={query}' },
  // Removal candidate: a feed of the reader's own search.
  { key: 'news', main: '{scheme}://{host}/news/search?q={query}&format=rss' },
])

const pages = pageRows([
  { key: 'search', main: '{scheme}://{host}/search?q={query}' },
  { key: 'news', main: '{scheme}://{host}/news/search?q={query}' },
])

export const bingFeeds = defineFeedUrls('bing', feeds, {
  hosts,
  lenient: { trailingSlash: true, fixedCase: true },
})

export const bingPages = definePageUrls(pages, { hosts, lenient: { trailingSlash: true } })

export const bing = definePlatform({
  hosts,
  feeds: bingFeeds,
  pages: bingPages,
})
