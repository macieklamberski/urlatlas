import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/openstatus.js'

// A status page is known by its markup, so its feeds are built on any origin, and claimed only on
// a tenant of OpenStatus's own domains, since a custom domain does not name the platform.
const feeds = feedRows([
  { key: 'updates', main: '{scheme}://{host}/feed/rss', format: 'rss' },
  { key: 'updates', main: '{scheme}://{host}/feed/atom', format: 'atom' },
])

// The feed of a page behind a password takes it as `pw`, the one parameter OpenStatus reads, so a
// main URL keeps none.
export const openstatus = defineFeedUrls('openstatus', feeds, {
  hosts,
  isQueryKept: false,
  lenient: { trailingSlash: true },
})
