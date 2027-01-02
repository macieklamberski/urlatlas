import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// The site redirects an artist address without its exact slug to the artist page, never the feed.
const feeds = feedRows([
  { key: 'artist', main: '{scheme}://ocremix.org/artist/{artistId}/{slug}/rss/remixes' },
  { key: 'latest', main: '{scheme}://ocremix.org/feeds/ten20/' },
  { key: 'torrents', main: '{scheme}://ocremix.org/torrents/rss' },
])

export const ocremix = defineFeedUrls('ocremix', feeds, { lenient: { trailingSlash: true } })
