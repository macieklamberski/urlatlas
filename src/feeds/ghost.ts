import { checks, hosts } from '../pages/ghost.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

const feeds = feedRows([
  { key: 'tag', main: '{scheme}://{host}/tag/{tag}/rss/' },
  { key: 'author', main: '{scheme}://{host}/author/{author}/rss/' },
  { key: 'blog', main: '{scheme}://{host}/rss/' },
  // No page gives the token, so this row only claims the feed.
  { key: 'private', main: '{scheme}://{host}/{token}/rss/' },
  // A collection a site's routes define, as `/archive/`, which a page path cannot tell apart from
  // a post, so `resolve` never builds it.
  { key: 'collection', main: '{scheme}://{host}/{collection}/rss/' },
])

export const ghost = defineFeedUrls('ghost', feeds, {
  hosts,
  checks,
  lenient: { trailingSlash: true },
})
