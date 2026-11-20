import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['creators.spotify.com'] }

// A station id starts with a hex digit, and a word in its place answers 404.
const stationIdRegex = /^[\da-f].*$/i

const feeds = defineFeedUrls(
  'spotify-for-creators',
  [{ key: 'podcast', main: 'https://anchor.fm/s/{stationId}/podcast/rss' }],
  {
    checks: { stationId: stationIdRegex },
  },
)

export const spotifyForCreators = {
  hosts,
  feeds,
} satisfies Platform
