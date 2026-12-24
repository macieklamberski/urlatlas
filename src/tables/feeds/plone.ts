import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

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

export const plone = defineFeedUrls('plone', feeds)
