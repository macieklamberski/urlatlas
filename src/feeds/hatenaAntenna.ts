import { checks } from '../pages/hatenaAntenna.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

const feeds = feedRows([
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'group', main: '{scheme}://a.hatena.ne.jp/{username}/rss?gid={groupId}' },
  { key: 'antenna', main: '{scheme}://a.hatena.ne.jp/{username}/rss' },
])

export const hatenaAntenna = defineFeedUrls('hatena-antenna', feeds, {
  checks,
})
