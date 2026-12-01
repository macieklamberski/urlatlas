import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

// A wiki runs on its own domain, under its install path, and is known only by its marker, so its
// feeds are built here but not claimed. The template links the namespace's pages feed, not its
// changes.
const feeds = feedRows([
  { key: 'namespace', main: '{scheme}://{host}{/base*}/feed.php?ns={namespace}' },
  { key: 'namespace-pages', main: '{scheme}://{host}{/base*}/feed.php?mode=list&ns={namespace}' },
  { key: 'recent-changes', main: '{scheme}://{host}{/base*}/feed.php' },
])

const pages = pageRows([])

export const dokuwikiFeeds = defineFeedUrls('dokuwiki', feeds)

export const dokuwikiPages = definePageUrls(pages)

export const dokuwiki = definePlatform({
  feeds: dokuwikiFeeds,
  pages: dokuwikiPages,
})
