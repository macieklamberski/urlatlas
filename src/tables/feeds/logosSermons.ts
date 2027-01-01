import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks } from '../pages/logosSermons.js'

// `next` opens an older page of the same feed, and `series` changes nothing, so every parameter is
// dropped.
const feeds = feedRows([
  {
    key: 'channel',
    main: '{scheme}://sermons.logos.com/api/channels/{channelId}/feed',
    aliases: ['{scheme}://sermons.faithlife.com/api/channels/{channelId}/feed'],
  },
])

export const logosSermons = defineFeedUrls('logos-sermons', feeds, {
  checks,
  lenient: { trailingSlash: true },
  isQueryKept: false,
})
