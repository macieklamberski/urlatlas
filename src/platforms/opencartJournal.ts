import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// A store is known only by its markup, so its feeds are built under the store root and claimed on
// no host. The blog route is named for the Journal version. OpenCart 4 separates a route's method
// with a dot and answers the slash form with a 404, and only Journal 3 runs on it, so its dot form
// is a second spelling of the Journal 3 feed.
const feeds = feedRows([
  {
    key: 'blog',
    main: '{scheme}://{host}{/base*}/index.php?route={version}/blog/feed',
    format: 'rss',
    aliases: ['{scheme}://{host}{/base*}/index.php?route=journal3/blog.feed'],
  },
])

const pages = pageRows([])

export const opencartJournal = {
  feeds: defineFeedUrls('opencart-journal', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
