import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/bonusLevel.js'

const feeds = feedRows([
  { key: 'levels', main: '{scheme}://bonuslevel.org/feed/levels_{gameId}.html' },
  { key: 'updates', main: '{scheme}://bonuslevel.org/feed/' },
])

export const bonusLevel = defineFeedUrls('bonus-level', feeds, {
  hosts,
  lenient: { trailingSlash: true },
})
