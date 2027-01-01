import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks } from '../pages/letterboxd.js'

const feeds = feedRows([
  {
    key: 'diary',
    main: '{scheme}://letterboxd.com/{username}/rss/',
    aliases: ['{scheme}://embed.letterboxd.com/{username}/rss/'],
  },
])

export const letterboxd = defineFeedUrls('letterboxd', feeds, { checks })
