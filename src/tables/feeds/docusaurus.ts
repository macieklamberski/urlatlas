import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// A site runs on its own domain and is known only by its marker, so its feeds are built here but
// not claimed. A site can hold several blogs, each at a route it picks, so the base is the root of
// one blog, as `/docs/changelog`.
const feeds = feedRows([
  { key: 'blog', main: '{scheme}://{host}{/base*}/rss.xml', format: 'rss' },
  { key: 'blog', main: '{scheme}://{host}{/base*}/atom.xml', format: 'atom' },
  { key: 'blog', main: '{scheme}://{host}{/base*}/feed.json', format: 'json' },
  // Docusaurus 1 writes its RSS feed under another name.
  { key: 'blog', main: '{scheme}://{host}{/base*}/feed.xml', format: 'rss', variant: 'v1' },
])

export const docusaurus = defineFeedUrls('docusaurus', feeds)
