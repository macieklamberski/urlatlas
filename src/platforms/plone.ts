import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

// A site is known only by its markup, so its feeds are built under the portal or folder URL the
// page prints and claimed on no host. The base holds the portal's folder, the path a folder below
// it. The search feed carries the search page's query as it is.
const feeds = feedRows([
  // Removal candidate: a feed of the reader's own search.
  { key: 'search', main: '{scheme}://{host}{/base*}/search_rss{?query*}' },
  { key: 'site', main: '{scheme}://{host}{/base*}/RSS', format: 'rdf' },
  { key: 'site', main: '{scheme}://{host}{/base*}/rss.xml', format: 'rss' },
  { key: 'site', main: '{scheme}://{host}{/base*}/atom.xml', format: 'atom' },
  { key: 'folder', main: '{scheme}://{host}{/base*}{/path*}/RSS', format: 'rdf' },
  { key: 'folder', main: '{scheme}://{host}{/base*}{/path*}/rss.xml', format: 'rss' },
  { key: 'folder', main: '{scheme}://{host}{/base*}{/path*}/atom.xml', format: 'atom' },
])

// The search page sits under the portal root, at `search` or the view name `@@search`, and its
// query is the search feed's. The site page is the portal root itself.
const pages = pageRows([
  {
    key: 'search',
    main: '{scheme}://{host}{/base*}/search{?query*}',
    aliases: ['{scheme}://{host}{/base*}/@@search{?query*}'],
  },
  { key: 'site', main: '{scheme}://{host}{/base*}' },
])

export const ploneFeeds = defineFeedUrls('plone', feeds)

export const plonePages = definePageUrls(pages, {
  lenient: { fixedCase: true, trailingSlash: true },
})

export const plone = definePlatform({
  feeds: ploneFeeds,
  pages: plonePages,
})
