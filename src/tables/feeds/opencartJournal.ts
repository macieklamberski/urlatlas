import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// A store is known only by its markup, so its feeds are built under the store root and claimed on
// no host. The blog route is named for the Journal version.
const feeds = feedRows([
  {
    key: 'blog',
    main: '{scheme}://{host}{/base*}/index.php?route={version}/blog/feed',
    format: 'rss',
  },
  // OpenCart separates a route's method with a dot since 4.0.2 and answers the slash form with a
  // 404, and OpenCart 3 does the reverse. Only Journal 3 runs on OpenCart 4.
  {
    key: 'blog',
    main: '{scheme}://{host}{/base*}/index.php?route=journal3/blog.feed',
    format: 'rss',
    variant: 'opencart4',
  },
])

export const opencartJournal = defineFeedUrls('opencart-journal', feeds)
