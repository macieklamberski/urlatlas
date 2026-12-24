import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/nethouse.js'

const feeds = feedRows([
  { key: 'news', main: '{scheme}://{host}/posts/rss' },
  { key: 'articles', main: '{scheme}://{host}/articles/rss' },
])

export const nethouse = defineFeedUrls('nethouse', feeds, {
  hosts,
  lenient: { trailingSlash: true },
})
