import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'

// A wiki runs on its own domain, under its install path, and is known only by its marker, so its
// feeds are built here but not claimed. The template links the namespace's pages feed, not its
// changes.
const feeds = feedRows([
  { key: 'namespace', main: '{scheme}://{host}{/base*}/feed.php?ns={namespace}' },
  { key: 'namespace-pages', main: '{scheme}://{host}{/base*}/feed.php?mode=list&ns={namespace}' },
  { key: 'recent-changes', main: '{scheme}://{host}{/base*}/feed.php' },
])

// The core template links the install root as `<link rel="start">`, a folder that ends in a
// slash, so a read of that link gives the base its feeds are built under.
const pages = urlRows([{ key: 'start', main: '{scheme}://{host}{/base*}/' }])

export const dokuwiki = definePlatform({
  feeds: defineFeedUrls('dokuwiki', feeds),
  pages: definePageUrls(pages),
})
