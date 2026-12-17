import { checks } from '../pages/devto.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// `/feed/latest` reads before `/feed/{owner}`, so a user named latest reads as the latest feed.
// `/rss` serves the same channel as `/feed`, which the page links, so its row only claims.
const feeds = feedRows([
  { key: 'community', main: 'https://dev.to/feed', aliases: ['https://dev.to/rss'] },
  { key: 'latest', main: 'https://dev.to/feed/latest' },
  { key: 'tag', main: 'https://dev.to/feed/tag/{tag}' },
  { key: 'posts', main: 'https://dev.to/feed/{owner}' },
])

export const devto = defineFeedUrls('devto', feeds, { checks, lenient: { trailingSlash: true } })
