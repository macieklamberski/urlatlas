import { checks } from '../pages/pchome.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

const feeds = feedRows([
  { key: 'category', main: 'https://mypaper.pchome.com.tw/{username}/rss?cid={category}' },
  { key: 'posts', main: 'https://mypaper.pchome.com.tw/{username}/rss' },
])

export const pchome = defineFeedUrls('pchome', feeds, { checks })
