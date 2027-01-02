import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// `www.well.com` redirects to `people.well.com`.
const feeds = feedRows([
  {
    key: 'conference',
    main: '{scheme}://people.well.com/conf/{conference}/topics/newtopics.rss',
    aliases: ['{scheme}://well.com/conf/{conference}/topics/newtopics.rss'],
  },
  {
    key: 'topic',
    main: '{scheme}://people.well.com/conf/{conference}/topics/{topicId}/recent.rss',
    aliases: ['{scheme}://well.com/conf/{conference}/topics/{topicId}/recent.rss'],
  },
])

export const well = defineFeedUrls('well', feeds)
