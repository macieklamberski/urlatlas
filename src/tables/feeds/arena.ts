import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// `/editorial/feed/rss` reads before `/{username}/feed/rss`, so it reads as the editorial feed.
const feeds = feedRows([
  { key: 'editorial', main: '{scheme}://www.are.na/editorial/feed/rss' },
  { key: 'profile', main: '{scheme}://www.are.na/{username}/feed/rss' },
  { key: 'channel', main: '{scheme}://www.are.na/{username}/{channel}/feed/rss' },
])

export const arena = defineFeedUrls('arena', feeds)
