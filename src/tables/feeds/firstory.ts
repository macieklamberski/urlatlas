import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

const feeds = feedRows([
  {
    key: 'podcast',
    main: '{scheme}://feed.firstory.me/rss/user/{cuid}',
    aliases: [
      // Served spellings, which redirect to the one above. Claimed, never built.
      '{scheme}://open.firstory.me/rss/user/{cuid}',
      '{scheme}://open.firstory.fm/rss/user/{cuid}',
    ],
  },
])

export const firstory = defineFeedUrls('firstory', feeds, { lenient: { hostWww: false } })
