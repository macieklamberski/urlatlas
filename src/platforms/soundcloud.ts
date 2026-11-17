import { getPathSegments } from 'trousse'
import type { Platform, PlatformFeedTable } from '../types.js'
import { definePlatformFeeds } from '../utils/feeds.js'

const hosts = { exact: ['soundcloud.com', 'www.soundcloud.com', 'm.soundcloud.com'] }

const feedSegmentRegex = /^soundcloud:(?:users|sets|playlists):\d+$/i

const feeds = definePlatformFeeds([
  {
    key: 'soundcloud:tracks',
    main: 'https://feeds.soundcloud.com/users/soundcloud:users:{userId}/sounds.rss',
    aliases: [
      // The user path without sounds.rss serves the same feed.
      'https://feeds.soundcloud.com/users/soundcloud:users:{userId}',
    ],
  },
  {
    key: 'soundcloud:playlist',
    main: 'https://feeds.soundcloud.com/playlists/soundcloud:sets:{playlistId}/sounds.rss',
    aliases: [
      // The same feed without sounds.rss, and with playlists in place of sets.
      'https://feeds.soundcloud.com/playlists/soundcloud:sets:{playlistId}',
      'https://feeds.soundcloud.com/playlists/soundcloud:playlists:{playlistId}/sounds.rss',
    ],
  },
])

// A user or playlist id is digits, and a word in its place answers 400 or 404.
const getFeedHint: PlatformFeedTable['getFeedHint'] = (url) => {
  const [, feedSegment] = getPathSegments(url)

  if (!feedSegment || !feedSegmentRegex.test(feedSegment)) {
    return
  }

  return feeds.getFeedHint(url)
}

export const soundcloud = {
  hosts,
  feeds,
  getFeedHint,
} satisfies Platform
