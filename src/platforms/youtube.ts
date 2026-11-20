import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = {
  exact: [
    'youtube.com',
    'www.youtube.com',
    'm.youtube.com',
    'music.youtube.com',
    'youtu.be',
    'www.youtu.be',
  ],
}

const feedUrl = 'https://www.youtube.com/feeds/videos.xml'

// The playlists YouTube derives from a channel, the UC of its ID replaced by the prefix. The bare
// UU list is the channel's uploads, the second spelling of the channel feed.
// See: https://stackoverflow.com/a/77816885.
const uploadsPlaylistKeys: Record<string, string> = {
  UULF: 'videos',
  UUSH: 'shorts',
  UULV: 'live',
  UULP: 'popular-videos',
  UUPS: 'popular-shorts',
  UUPV: 'popular-live',
  UUMO: 'member-videos',
  UUMS: 'member-shorts',
  UUMV: 'member-live',
}

// A channel ID is UC and then word characters and hyphens.
const channelIdRegex = /^UC[\w-]+$/
// Watch Later, Liked videos and the Music likes are private, and a mix is generated per viewer, so
// none of them has a feed. RDCLAK lists are curated YouTube Music playlists, not mixes.
const feedlessListRegex = /^(?:WL|LL|LM)$|^RD(?!CLAK)/

const isPlaylistId = (value: string): boolean => {
  return !feedlessListRegex.test(value)
}

// The legacy `?user=` feed takes old-style usernames only, never an @handle, and returns the same
// Atom content as `?channel_id=`. YouTube's own autodiscovery always uses `channel_id`.
const feeds = defineFeedUrls(
  'youtube',
  [
    {
      key: 'all',
      main: `${feedUrl}?channel_id={channelId}`,
      aliases: [`${feedUrl}?user={user}`],
    },
    { key: 'playlist', main: `${feedUrl}?playlist_id={playlistId}` },
    ...Object.values(uploadsPlaylistKeys).map((key) => {
      return { key, main: `${feedUrl}?playlist_id={playlistId}` }
    }),
  ],
  {
    checks: { channelId: channelIdRegex, playlistId: isPlaylistId },
  },
)

export const youtube = {
  hosts,
  feeds,
} satisfies Platform
