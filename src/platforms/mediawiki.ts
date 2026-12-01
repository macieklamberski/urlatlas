import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

// A wiki runs on its own domain, under its script path, and is known only by its marker, so its
// feeds are built here but not claimed. A wiki reads a space in a title written as `_`, `%20` or
// `+` alike.
const feeds = feedRows([
  {
    key: 'history',
    main: '{scheme}://{host}{/base*}/index.php?title={title}&action=history&feed=atom',
    format: 'atom',
  },
  {
    key: 'recent-changes',
    main: '{scheme}://{host}{/base*}/index.php?title=Special:RecentChanges&feed=atom',
    format: 'atom',
  },
])

// Every page head links the wiki's RSD document under its script path, whatever the skin, so the
// link names the folder the feeds sit in.
const pages = pageRows([{ key: 'rsd', main: '{scheme}://{host}{/base*}/api.php?action=rsd' }])

export const mediawikiFeeds = defineFeedUrls('mediawiki', feeds)

export const mediawikiPages = definePageUrls(pages)

export const mediawiki = definePlatform({
  feeds: mediawikiFeeds,
  pages: mediawikiPages,
})
