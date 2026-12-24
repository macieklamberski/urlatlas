import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks } from '../pages/spotifyForCreators.js'

const feeds = feedRows([{ key: 'podcast', main: '{scheme}://anchor.fm/s/{stationId}/podcast/rss' }])

export const spotifyForCreators = defineFeedUrls('spotify-for-creators', feeds, {
  checks,
  lenient: { trailingSlash: true },
})
