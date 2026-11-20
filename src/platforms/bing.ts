import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['bing.com', 'cn.bing.com', 'www.bing.com'] }

// Web and news search answer with RSS when `format=rss` is set.
const feeds = defineFeedUrls(
  'bing',
  [
    // Removal candidate: a feed of the reader's own search.
    { key: 'search', main: '{scheme}://{host}/search?q={query}&format=rss' },
    // Removal candidate: a feed of the reader's own search.
    { key: 'news', main: '{scheme}://{host}/news/search?q={query}&format=rss' },
  ],
  { hosts: { exact: hosts.exact } },
)

export const bing = {
  hosts,
  feeds,
} satisfies Platform
