import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks } from '../pages/hatenaAntenna.js'

const feeds = feedRows([
  { key: 'group', main: '{scheme}://a.hatena.ne.jp/{username}/rss?gid={groupId}' },
  { key: 'antenna', main: '{scheme}://a.hatena.ne.jp/{username}/rss' },
])

export const hatenaAntenna = defineFeedUrls('hatena-antenna', feeds, {
  checks,
})
