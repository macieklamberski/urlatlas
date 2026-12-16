import { checks } from '../pages/buzzsprout.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

const feeds = feedRows([
  {
    key: 'podcast',
    main: 'https://rss.buzzsprout.com/{podcastId}.rss',
    aliases: [
      // Served spellings, which redirect to the one above. Claimed, never built.
      'https://feeds.buzzsprout.com/{podcastId}.rss',
      'https://buzzsprout.com/{podcastId}.rss',
    ],
  },
])

export const buzzsprout = defineFeedUrls('buzzsprout', feeds, { checks })
