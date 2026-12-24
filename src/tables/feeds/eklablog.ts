import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/eklablog.js'

// A blog off the domains is known only by its marker, so its feeds are built here but not claimed.
const feeds = feedRows([
  { key: 'posts', main: '{scheme}://{host}/rss' },
  { key: 'comments', main: '{scheme}://{host}/rss/comments' },
])

export const eklablog = defineFeedUrls('eklablog', feeds, {
  hosts,
  lenient: { tenantWww: true, trailingSlash: true },
})
