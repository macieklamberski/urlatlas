import { checks } from '../pages/spotifyForCreators.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

const feeds = feedRows([{ key: 'podcast', main: '{scheme}://anchor.fm/s/{stationId}/podcast/rss' }])

/** @deprecated Spotify for Creators pages redirect to open.spotify.com, which links no feed. */
export const spotifyForCreators = defineFeedUrls('spotify-for-creators', feeds, {
  checks,
  lenient: { trailingSlash: true },
})
