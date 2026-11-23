import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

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
const playlistUrl = `${feedUrl}?playlist_id={playlistId}`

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

// A channel ID is UC and 22 characters, so an uploads list is its prefix and 22 characters. The
// fixed length tells UULF and a channel ID from UU and a channel ID that starts with LF.
const toUploadsListRegex = (prefix: string): RegExp => {
  return new RegExp(`^${prefix}[\\w-]{22}$`)
}

const channelUploadsRegex = toUploadsListRegex('UU')

const uploadsListRegexes = [
  channelUploadsRegex,
  ...Object.keys(uploadsPlaylistKeys).map(toUploadsListRegex),
]

const isPlaylistId = (value: string): boolean => {
  return !feedlessListRegex.test(value)
}

const isPlainPlaylistId = (value: string): boolean => {
  return !uploadsListRegexes.some((regex) => regex.test(value))
}

const checks = { channelId: channelIdRegex, playlistId: isPlaylistId }

// The legacy `?user=` feed takes old-style usernames only, never an @handle, and returns the same
// Atom content as `?channel_id=`. YouTube's own autodiscovery always uses `channel_id`.
const feeds = [
  {
    key: 'all',
    main: `${feedUrl}?channel_id={channelId}`,
    aliases: [`${feedUrl}?user={user}`],
  },
  // The channel ID cannot be read from its uploads list by a row, so the list has its own main URL.
  { key: 'all', main: playlistUrl, checks: { playlistId: channelUploadsRegex } },
  { key: 'playlist', main: playlistUrl, checks: { playlistId: isPlainPlaylistId } },
  ...Object.entries(uploadsPlaylistKeys).map(([prefix, key]) => {
    return { key, main: playlistUrl, checks: { playlistId: toUploadsListRegex(prefix) } }
  }),
] as const

const pages = [] as const

export const youtube = {
  hosts,
  feeds: defineFeedUrls('youtube', feeds, { checks }),
  pages: defineUrls(pages, { checks }),
} satisfies Platform
