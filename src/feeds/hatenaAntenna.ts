import { checks } from '../pages/hatenaAntenna.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// The page links its feeds over http, and the same spelling dedupes against that link.
const feeds = feedRows([
  { key: 'group', main: '{scheme}://a.hatena.ne.jp/{username}/rss?gid={groupId}' },
  { key: 'antenna', main: '{scheme}://a.hatena.ne.jp/{username}/rss' },
])

export const hatenaAntenna = defineFeedUrls('hatena-antenna', feeds, {
  checks,
  defaults: { scheme: 'http' },
})
