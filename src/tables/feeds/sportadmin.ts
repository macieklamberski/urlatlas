import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks, hosts } from '../pages/sportadmin.js'

const feeds = feedRows([
  { key: 'team', main: '{scheme}://{host}/rss/?SID={sectionId}' },
  { key: 'news', main: '{scheme}://{host}/rss/' },
])

export const sportadmin = defineFeedUrls('sportadmin', feeds, {
  hosts,
  checks,
  lenient: { trailingSlash: true },
})
