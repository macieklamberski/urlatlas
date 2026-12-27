import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

const feeds = feedRows([
  { key: 'profile', main: '{scheme}://www.are.na/{username}/feed/rss' },
  { key: 'channel', main: '{scheme}://www.are.na/{username}/{channel}/feed/rss' },
])

export const arena = defineFeedUrls('arena', feeds)
