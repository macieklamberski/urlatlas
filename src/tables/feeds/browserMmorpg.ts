import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks, hosts } from '../pages/browserMmorpg.js'

const feeds = feedRows([
  { key: 'game', main: '{scheme}://browsermmorpg.com/game-{slug}--{gameId}/feed.xml' },
  { key: 'articles', main: '{scheme}://browsermmorpg.com/articles/feed.xml' },
])

export const browserMmorpg = defineFeedUrls('browser-mmorpg', feeds, {
  hosts,
  checks,
})
