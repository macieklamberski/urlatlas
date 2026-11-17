import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['soundcloud.com', 'www.soundcloud.com', 'm.soundcloud.com'] }

// A user or playlist id is digits, and a word in its place answers 400 or 404.
const isDigits = (value: string): boolean => digitsRegex.test(value)

const feeds = defineFeedUrls(
  'soundcloud',
  [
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
  ],
  { checks: { userId: isDigits, playlistId: isDigits } },
)

export const soundcloud = {
  hosts,
  feeds,
  getFeedHint: feeds.getFeedHint,
} satisfies Platform
