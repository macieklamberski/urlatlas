import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/bloggo.js'

const feeds = feedRows([
  { key: 'posts', main: '{scheme}://{host}/feed/' },
  { key: 'post-comments', main: '{scheme}://{host}/{slug}/feed/' },
])

export const bloggo = defineFeedUrls('bloggo', feeds, {
  hosts,
  lenient: { tenantWww: true, trailingSlash: true },
})
