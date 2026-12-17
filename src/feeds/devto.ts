import { checks } from '../pages/devto.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// `/feed/latest` reads before `/feed/{owner}`, so a user named latest reads as the latest feed.
// `/rss` serves the same channel as `/feed`, which the page links, so its row only claims.
const feeds = feedRows([
  { key: 'community', main: '{scheme}://dev.to/feed', aliases: ['{scheme}://dev.to/rss'] },
  { key: 'latest', main: '{scheme}://dev.to/feed/latest' },
  { key: 'tag', main: '{scheme}://dev.to/feed/tag/{tag}' },
  { key: 'posts', main: '{scheme}://dev.to/feed/{owner}' },
])

export const devto = defineFeedUrls('devto', feeds, { checks, lenient: { trailingSlash: true } })
