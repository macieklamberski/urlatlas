import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

const feeds = feedRows([
  // Before the playlist row, so the show feed never reads as a playlist named podcast.
  { key: 'show', main: '{scheme}://omny.fm/shows/{show}/playlists/podcast.rss' },
  // Every show feed answers 302 to its playlist here, which names no show. A named playlist
  // redirects here too, and no URL tells it apart from the show's own.
  {
    key: 'show',
    main: '{scheme}://www.omnycontent.com/d/playlist/{orgId}/{programId}/{playlistId}/podcast.rss',
  },
  { key: 'playlist', main: '{scheme}://omny.fm/shows/{show}/playlists/{playlist}.rss' },
])

// The paging of a feed, read in any case. A private one takes the listener's `accessToken`.
const queryParamsRegex = /^(?:page|pageSize)$/i

export const omnystudio = defineFeedUrls('omnystudio', feeds, { queryParams: queryParamsRegex })
