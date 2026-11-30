import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { wordOrHyphenRegex, wordRegex } from '../utils/urls.js'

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
// Watch Later, Liked videos and the Music likes are private, and a mix is generated per viewer, so
// none of them has a feed. RDCLAK lists are curated YouTube Music playlists, not mixes.
const feedlessListRegex = /^(?:WL|LL|LM|RD(?!CLAK).*)$/

// A channel ID is UC and 22 characters, so an uploads list is its prefix and 22 characters. The
// fixed length tells UULF and a channel ID from UU and a channel ID that starts with LF.
const toUploadsListRegex = (prefix: string): RegExp => {
  return new RegExp(`^${prefix}[\\w-]{22}$`)
}

const channelUploadsRegex = toUploadsListRegex('UU')

const uploadsListRegexes = [channelUploadsRegex, ...uploadsPlaylistPrefixes.map(toUploadsListRegex)]

// Exported so a reader of a page's `list` value can tell a playlist with a feed from one without.
export const isYoutubeFeedPlaylistId = (value: string): boolean => {
  return !feedlessListRegex.test(value)
}

const isPlainPlaylistId = (value: string): boolean => {
  return !uploadsListRegexes.some((regex) => regex.test(value))
}

const feedChecks = { channelId: channelIdRegex, playlistId: isYoutubeFeedPlaylistId }

// A channel page may carry a format suffix, as `.rss`, and a video ID is word characters and
// hyphens.
const pageChecks = { channelId: channelIdRegex, format: wordRegex, videoId: wordOrHyphenRegex }

// YouTube's own autodiscovery always uses `channel_id`.
const feeds = feedRows([
  { key: 'all', main: `${feedUrl}?channel_id={channelId}` },
  // The legacy `?user=` feed takes old-style usernames only, never an @handle, and returns the same
  // Atom content as `?channel_id=`. A username names no channel ID, so it is a row of its own.
  { key: 'all', main: `${feedUrl}?user={user}` },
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

// A live stream embed without a channel ID shows no channel. The list a page carries in `list` is
// read by the caller.
const pages = pageRows([
  { key: 'channel', main: '{scheme}://{host}/channel/{channelId}.{format}{/tail*}' },
  { key: 'channel', main: '{scheme}://{host}/channel/{channelId}{/tail*}' },
  { key: 'live-stream', main: '{scheme}://{host}/embed/live_stream?channel={channelId}' },
  { key: 'live-stream', main: '{scheme}://{host}/embed/live_stream' },
  { key: 'handle', main: '{scheme}://{host}/@{handle}{/tail*}' },
  { key: 'handle', main: '{scheme}://{host}/user/{user}{/tail*}' },
  { key: 'handle', main: '{scheme}://{host}/c/{name}{/tail*}' },
  { key: 'watch', main: '{scheme}://{host}/watch?v={videoId}' },
  { key: 'watch', main: '{scheme}://youtu.be/{videoId}{/tail*}' },
  { key: 'watch', main: '{scheme}://{host}/live/{videoId}{/tail*}' },
  { key: 'short', main: '{scheme}://{host}/shorts/{videoId}{/tail*}' },
  { key: 'player', main: '{scheme}://{host}{/tail*}?v={videoId}' },
  { key: 'other', main: '{scheme}://{host}{/tail*}' },
])

export const youtube = {
  hosts,
  feeds: defineFeedUrls('youtube', feeds, { checks: feedChecks }),
  pages: definePageUrls(pages, {
    hosts,
    checks: pageChecks,
    lenient: { trailingSlash: true },
  }),
} satisfies Platform
