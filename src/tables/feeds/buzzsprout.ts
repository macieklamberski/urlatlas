import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks } from '../pages/buzzsprout.js'

const feeds = feedRows([
  {
    key: 'podcast',
    main: '{scheme}://rss.buzzsprout.com/{podcastId}.rss',
    aliases: [
      // Served spellings, which redirect to the one above. Claimed, never built.
      '{scheme}://feeds.buzzsprout.com/{podcastId}.rss',
      '{scheme}://buzzsprout.com/{podcastId}.rss',
    ],
  },
])

export const buzzsprout = defineFeedUrls('buzzsprout', feeds, { checks })
