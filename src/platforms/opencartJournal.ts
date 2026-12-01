import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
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

// OpenCart prints the store root as `<base href>`, and the store is the folder that link sits in,
// with a last segment that ends in no slash read as a file.
const pages = pageRows([
  { key: 'store', main: '{scheme}://{host}{/base*}/' },
  { key: 'store', main: '{scheme}://{host}{/base*}/{file}' },
])

export const opencartJournalFeeds = defineFeedUrls('opencart-journal', feeds)

export const opencartJournalPages = definePageUrls(pages)

export const opencartJournal = definePlatform({
  feeds: opencartJournalFeeds,
  pages: opencartJournalPages,
})
