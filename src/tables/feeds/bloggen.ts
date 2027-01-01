import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// A blog opens on the `www` host alone. The bare one redirects each address to an error page.
const feeds = feedRows([
  { key: 'most-read', main: '{scheme}://www.bloggen.be/top_100.rss', format: 'rdf' },
  { key: 'updated', main: '{scheme}://www.bloggen.be/laatst_bijgewerkt.rss', format: 'rdf' },
  { key: 'posts', main: '{scheme}://www.bloggen.be/{blog}/atom.xml', format: 'atom' },
  { key: 'posts', main: '{scheme}://www.bloggen.be/{blog}/rdf.rss', format: 'rss' },
])

// The server reads a blog name in any letter case.
export const bloggen = defineFeedUrls('bloggen', feeds, { lenient: { valueCase: ['blog'] } })
