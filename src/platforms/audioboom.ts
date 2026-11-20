import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['audioboom.com', 'www.audioboom.com'] }

const feeds = defineFeedUrls(
  'audioboom',
  [
    { key: 'podcast', main: 'https://audioboom.com/channels/{channelId}.rss' },
    { key: 'playlist', main: 'https://audioboom.com/playlists/{playlistId}.rss' },
  ],
  // A channel id and a playlist id are digits.
  {
    checks: { channelId: digitsRegex, playlistId: digitsRegex },
  },
)

export const audioboom = {
  hosts,
  feeds,
} satisfies Platform
