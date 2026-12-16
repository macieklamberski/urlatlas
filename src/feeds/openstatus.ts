import { hosts } from '../pages/openstatus.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// A status page is known by its markup, so its feeds are built on any origin, and claimed only on
// a tenant of OpenStatus's own domains, since a custom domain does not name the platform.
const feeds = feedRows([
  { key: 'updates', main: '{scheme}://{host}/feed/rss', format: 'rss' },
  { key: 'updates', main: '{scheme}://{host}/feed/atom', format: 'atom' },
])

export const openstatus = defineFeedUrls('openstatus', feeds, {
  hosts,
  lenient: { trailingSlash: true },
})
