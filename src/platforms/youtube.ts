import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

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
const uploadsPlaylistPrefixes = [
  'UULF',
  'UUSH',
  'UULV',
  'UULP',
  'UUPS',
  'UUPV',
  'UUMO',
  'UUMS',
  'UUMV',
]

// A channel ID is UC and then word characters and hyphens.
const channelIdRegex = /^UC[\w-]+$/
// Watch Later, Liked videos, the Music likes and the viewer's own mix are private, so none of them
// has a feed. A mix of a video, as `RD` or `RDAMVM` and the video ID, answers a feed of 15 entries.
const feedlessListRegex = /^(?:WL|LL|LM|RDMM)$/

// A channel ID is UC and 22 characters, so an uploads list is its prefix and 22 characters. The
// fixed length tells UULF and a channel ID from UU and a channel ID that starts with LF.
const toUploadsListRegex = (prefix: string): RegExp => {
  return new RegExp(`^${prefix}[\\w-]{22}$`)
}

const channelUploadsRegex = toUploadsListRegex('UU')

const uploadsListRegexes = [channelUploadsRegex, ...uploadsPlaylistPrefixes.map(toUploadsListRegex)]

const isPlaylistId = (value: string): boolean => {
  return !feedlessListRegex.test(value)
}

const isPlainPlaylistId = (value: string): boolean => {
  return !uploadsListRegexes.some((regex) => regex.test(value))
}

const checks = { channelId: channelIdRegex, playlistId: isPlaylistId }

// The legacy `?user=` feed takes old-style usernames only, never an @handle, and returns the same
// Atom content as `?channel_id=`. YouTube's own autodiscovery always uses `channel_id`.
const feeds = feedRows([
  {
    key: 'all',
    main: `${feedUrl}?channel_id={channelId}`,
    aliases: [`${feedUrl}?user={user}`],
  },
  // The channel ID cannot be read from its uploads list by a row, so the list has its own main URL.
  { key: 'all', main: playlistUrl, checks: { playlistId: channelUploadsRegex } },
  { key: 'playlist', main: playlistUrl, checks: { playlistId: isPlainPlaylistId } },
  { key: 'videos', main: playlistUrl, checks: { playlistId: toUploadsListRegex('UULF') } },
  { key: 'shorts', main: playlistUrl, checks: { playlistId: toUploadsListRegex('UUSH') } },
  { key: 'live', main: playlistUrl, checks: { playlistId: toUploadsListRegex('UULV') } },
  { key: 'popular-videos', main: playlistUrl, checks: { playlistId: toUploadsListRegex('UULP') } },
  { key: 'popular-shorts', main: playlistUrl, checks: { playlistId: toUploadsListRegex('UUPS') } },
  { key: 'popular-live', main: playlistUrl, checks: { playlistId: toUploadsListRegex('UUPV') } },
  { key: 'member-videos', main: playlistUrl, checks: { playlistId: toUploadsListRegex('UUMO') } },
  { key: 'member-shorts', main: playlistUrl, checks: { playlistId: toUploadsListRegex('UUMS') } },
  { key: 'member-live', main: playlistUrl, checks: { playlistId: toUploadsListRegex('UUMV') } },
])

const pages = pageRows([])

export const youtube = {
  hosts,
  feeds: defineFeedUrls('youtube', feeds, { checks }),
  pages: definePageUrls(pages, { checks }),
} satisfies Platform
