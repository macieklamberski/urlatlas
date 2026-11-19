import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['creators.spotify.com'] }

const feeds = defineFeedUrls('spotify-for-creators', [
  { key: 'podcast', main: 'https://anchor.fm/s/{stationId}/podcast/rss' },
])

export const spotifyForCreators = {
  hosts,
  feeds,
} satisfies Platform
