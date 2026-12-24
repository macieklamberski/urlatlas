import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks } from '../pages/pchome.js'

const feeds = feedRows([
  { key: 'category', main: '{scheme}://mypaper.pchome.com.tw/{username}/rss?cid={category}' },
  { key: 'posts', main: '{scheme}://mypaper.pchome.com.tw/{username}/rss' },
])

export const pchome = defineFeedUrls('pchome', feeds, { checks })
