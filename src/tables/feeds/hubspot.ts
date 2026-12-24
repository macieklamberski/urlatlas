import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/hubspot.js'

// A blog on a custom domain is known only by its marker, so its feeds are built under the blog root
// the page links, and claimed only for a blog at the root of HubSpot's own hosts. A podcast's feed
// is only claimed.
const feeds = feedRows([
  { key: 'author', main: '{scheme}://{host}{/base*}/author/{name}/rss.xml' },
  { key: 'tag', main: '{scheme}://{host}{/base*}/tag/{name}/rss.xml' },
  { key: 'tag', main: '{scheme}://{host}{/base*}/topic/{topic}/rss.xml' },
  { key: 'blog', main: '{scheme}://{host}{/base*}/rss.xml' },
  { key: 'podcast', main: '{scheme}://{host}{/base*}/podcasts/{id}/rss.xml' },
])

export const hubspot = defineFeedUrls('hubspot', feeds, { hosts })
