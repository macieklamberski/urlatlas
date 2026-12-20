import { checks } from '../pages/devto.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// `/feed/latest` reads before `/feed/{owner}`, so a user named latest reads as the latest feed.
// `/rss` serves the same channel as `/feed`, which the page links, so its row only claims.
// `/feed.rss` serves other items than `/feed`, so only the deeper feeds take a `.rss` alias.
const feeds = feedRows([
  { key: 'community', main: '{scheme}://dev.to/feed', aliases: ['{scheme}://dev.to/rss'] },
  {
    key: 'latest',
    main: '{scheme}://dev.to/feed/latest',
    aliases: ['{scheme}://dev.to/feed/latest.rss'],
  },
  {
    key: 'tag',
    main: '{scheme}://dev.to/feed/tag/{tag}',
    aliases: ['{scheme}://dev.to/feed/tag/{tag}.rss'],
  },
  {
    key: 'posts',
    main: '{scheme}://dev.to/feed/{owner}',
    aliases: ['{scheme}://dev.to/feed/{owner}.rss'],
  },
])

export const devto = defineFeedUrls('devto', feeds, { checks, lenient: { trailingSlash: true } })
