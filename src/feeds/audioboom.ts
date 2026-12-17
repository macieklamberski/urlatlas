import { checks } from '../pages/audioboom.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

const feeds = feedRows([
  { key: 'podcast', main: 'https://audioboom.com/channels/{channelId}.rss' },
  { key: 'playlist', main: 'https://audioboom.com/playlists/{playlistId}.rss' },
])

export const audioboom = defineFeedUrls('audioboom', feeds, { checks })
