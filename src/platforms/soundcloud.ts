import { getPathSegments } from 'trousse'
import type { Platform, PlatformFeedTable } from '../types.js'
import { definePlatformFeeds } from '../utils/feeds.js'

const hosts = ['soundcloud.com', 'www.soundcloud.com', 'm.soundcloud.com']

const feedSegmentRegex = /^soundcloud:(?:users|sets|playlists):\d+$/i

const feeds = definePlatformFeeds([
  {
    key: 'soundcloud:tracks',
    template: 'https://feeds.soundcloud.com/users/soundcloud:users:{userId}/sounds.rss',
  },
  // The user path without sounds.rss serves the same feed.
  {
    key: 'soundcloud:tracks',
    template: 'https://feeds.soundcloud.com/users/soundcloud:users:{userId}',
    isAlias: true,
  },
  {
    key: 'soundcloud:playlist',
    template: 'https://feeds.soundcloud.com/playlists/soundcloud:sets:{playlistId}/sounds.rss',
  },
  // The playlist path without sounds.rss, and with playlists in place of sets, serve the same feed.
  {
    key: 'soundcloud:playlist',
    template: 'https://feeds.soundcloud.com/playlists/soundcloud:sets:{playlistId}',
    isAlias: true,
  },
  {
    key: 'soundcloud:playlist',
    template: 'https://feeds.soundcloud.com/playlists/soundcloud:playlists:{playlistId}/sounds.rss',
    isAlias: true,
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
