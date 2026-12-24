import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks } from '../pages/audioboom.js'

// `page` is the one parameter that changes a feed. A private feed adds its `export_key`, which a
// main URL drops with every other one.
const feeds = feedRows([
  { key: 'podcast', main: '{scheme}://audioboom.com/channels/{channelId}.rss{?page}' },
  { key: 'playlist', main: '{scheme}://audioboom.com/playlists/{playlistId}.rss{?page}' },
])

export const audioboom = defineFeedUrls('audioboom', feeds, { checks })
