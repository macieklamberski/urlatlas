import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks } from '../pages/soundcloud.js'

const feeds = feedRows([
  {
    key: 'tracks',
    main: '{scheme}://feeds.soundcloud.com/users/soundcloud:users:{userId}/sounds.rss',
    aliases: [
      // The user path without sounds.rss serves the same feed.
      '{scheme}://feeds.soundcloud.com/users/soundcloud:users:{userId}',
    ],
  },
  {
    key: 'playlist',
    main: '{scheme}://feeds.soundcloud.com/playlists/soundcloud:sets:{playlistId}/sounds.rss',
    aliases: [
      // The same feed without sounds.rss, and with playlists in place of sets.
      '{scheme}://feeds.soundcloud.com/playlists/soundcloud:sets:{playlistId}',
      '{scheme}://feeds.soundcloud.com/playlists/soundcloud:playlists:{playlistId}/sounds.rss',
    ],
  },
])

export const soundcloud = defineFeedUrls('soundcloud', feeds, { checks })
