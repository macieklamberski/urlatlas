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
  // A page that links no feed names no blog, so the base is the site root and the blog sits at the
  // default route. Every version writes the Atom feed under this name.
  {
    key: 'blog',
    main: '{scheme}://{host}{/base*}/blog/atom.xml',
    format: 'atom',
    variant: 'default-route',
    isBuildOnly: true,
  },
])

export const docusaurus = defineFeedUrls('docusaurus', feeds)
