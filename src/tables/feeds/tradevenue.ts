import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks } from '../pages/tradevenue.js'

const feeds = feedRows([
  {
    key: 'user',
    main: '{scheme}://tradevenue.se/@{user}/rss',
    aliases: ['{scheme}://tradevenue.se/user/{user}/rss'],
  },
])

export const tradevenue = defineFeedUrls('tradevenue', feeds, {
  checks,
  lenient: { trailingSlash: true, valueCase: ['user'] },
})
