import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/bing.js'

// Web and news search answer with RSS when `format=rss` is set.
const feeds = feedRows([
  // Removal candidate: a feed of the reader's own search.
  { key: 'search', main: '{scheme}://{host}/search?format=rss&q={query}' },
  // Removal candidate: a feed of the reader's own search.
  { key: 'news', main: '{scheme}://{host}/news/search?q={query}&format=rss' },
])

export const bing = defineFeedUrls('bing', feeds, {
  hosts,
  lenient: { trailingSlash: true, textCase: true },
})
