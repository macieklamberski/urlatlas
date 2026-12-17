import { checks } from '../pages/soundcloud.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

const feeds = feedRows([
  {
    key: 'tracks',
    main: 'https://feeds.soundcloud.com/users/soundcloud:users:{userId}/sounds.rss',
    aliases: [
      // The user path without sounds.rss serves the same feed.
      'https://feeds.soundcloud.com/users/soundcloud:users:{userId}',
    ],
  },
  {
    key: 'playlist',
    main: 'https://feeds.soundcloud.com/playlists/soundcloud:sets:{playlistId}/sounds.rss',
    aliases: [
      // The same feed without sounds.rss, and with playlists in place of sets.
      'https://feeds.soundcloud.com/playlists/soundcloud:sets:{playlistId}',
      'https://feeds.soundcloud.com/playlists/soundcloud:playlists:{playlistId}/sounds.rss',
    ],
  },
])

export const soundcloud = defineFeedUrls('soundcloud', feeds, { checks })
