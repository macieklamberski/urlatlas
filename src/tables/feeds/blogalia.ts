import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/blogalia.js'

// `www` is a tenant, as `www.blogalia.com` is Blogalia's own news blog.
const feeds = feedRows([
  { key: 'posts', main: '{scheme}://{host}/rdf.xml', format: 'rdf' },
  { key: 'posts', main: '{scheme}://{host}/rss20.xml', format: 'rss' },
])

export const blogalia = defineFeedUrls('blogalia', feeds, { hosts, isWwwTenant: true })
