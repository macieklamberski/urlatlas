import { defineFaviconUrls } from '../utils/favicons.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { faviconRows, feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex, wordOrHyphenRegex, wordRegex } from '../utils/urls.js'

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

// The list type that names a playlist in `list`. An embed's `user_uploads` names a username there,
// and `search` a search query.
const playlistListTypeRegex = /^playlist$/i
const userUploadsListTypeRegex = /^user_uploads$/i

// The part of a channel ID after its UC is word characters and hyphens.
const feedChecks = {
  channel: wordOrHyphenRegex,
  channelId: channelIdRegex,
  playlistId: isYoutubeFeedPlaylistId,
}

// A channel page may carry a format suffix, as `.rss`, and a video ID is word characters and
// hyphens. A page of any kind may carry a playlist in `list`.
const pageChecks = {
  channel: wordOrHyphenRegex,
  format: wordRegex,
  videoId: wordOrHyphenRegex,
  list: isYoutubeFeedPlaylistId,
  listType: playlistListTypeRegex,
}

// YouTube's own autodiscovery always uses `channel_id`. The playlists derived from a channel are
// built from the part of its ID after the UC.
const feeds = feedRows([
  { key: 'all', main: `${feedUrl}?channel_id=UC{channel}` },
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
  { key: 'videos', main: `${feedUrl}?playlist_id=UULF{channel}`, isBuildOnly: true },
  { key: 'shorts', main: `${feedUrl}?playlist_id=UUSH{channel}`, isBuildOnly: true },
  { key: 'live', main: `${feedUrl}?playlist_id=UULV{channel}`, isBuildOnly: true },
  { key: 'popular-videos', main: `${feedUrl}?playlist_id=UULP{channel}`, isBuildOnly: true },
  { key: 'popular-shorts', main: `${feedUrl}?playlist_id=UUPS{channel}`, isBuildOnly: true },
  { key: 'popular-live', main: `${feedUrl}?playlist_id=UUPV{channel}`, isBuildOnly: true },
  { key: 'member-videos', main: `${feedUrl}?playlist_id=UUMO{channel}`, isBuildOnly: true },
  { key: 'member-shorts', main: `${feedUrl}?playlist_id=UUMS{channel}`, isBuildOnly: true },
  { key: 'member-live', main: `${feedUrl}?playlist_id=UUMV{channel}`, isBuildOnly: true },
])

// A live stream embed without a channel ID shows no channel. A page of any kind may name a playlist
// in `list`, and a row reads it beside the page's own values. A list that has no feed or that the
// list type names as something else passes the page to the same row without it. An embed's
// `user_uploads` list names a legacy username.
const pages = pageRows([
  {
    key: 'channel',
    main: '{scheme}://{host}/channel/UC{channel}.{format}{/tail*}{?list,listType}',
  },
  { key: 'channel', main: '{scheme}://{host}/channel/UC{channel}.{format}{/tail*}' },
  { key: 'channel', main: '{scheme}://{host}/channel/UC{channel}{/tail*}{?list,listType}' },
  { key: 'channel', main: '{scheme}://{host}/channel/UC{channel}{/tail*}' },
  { key: 'live-stream', main: '{scheme}://{host}/embed/live_stream?channel=UC{channel}' },
  { key: 'live-stream', main: '{scheme}://{host}/embed/live_stream' },
  { key: 'handle', main: '{scheme}://{host}/@{handle}{/tail*}{?list,listType}' },
  { key: 'handle', main: '{scheme}://{host}/@{handle}{/tail*}' },
  { key: 'handle', main: '{scheme}://{host}/user/{user}{/tail*}{?list,listType}' },
  { key: 'handle', main: '{scheme}://{host}/user/{user}{/tail*}' },
  { key: 'handle', main: '{scheme}://{host}/c/{name}{/tail*}{?list,listType}' },
  { key: 'handle', main: '{scheme}://{host}/c/{name}{/tail*}' },
  { key: 'watch', main: '{scheme}://{host}/watch?v={videoId}{&list,listType}' },
  { key: 'watch', main: '{scheme}://{host}/watch?v={videoId}' },
  { key: 'watch', main: '{scheme}://youtu.be/{videoId}{/tail*}{?list,listType}' },
  { key: 'watch', main: '{scheme}://youtu.be/{videoId}{/tail*}' },
  { key: 'watch', main: '{scheme}://{host}/live/{videoId}{/tail*}{?list,listType}' },
  { key: 'watch', main: '{scheme}://{host}/live/{videoId}{/tail*}' },
  { key: 'short', main: '{scheme}://{host}/shorts/{videoId}{/tail*}{?list,listType}' },
  { key: 'short', main: '{scheme}://{host}/shorts/{videoId}{/tail*}' },
  { key: 'player', main: '{scheme}://{host}{/tail*}?v={videoId}{&list,listType}' },
  { key: 'player', main: '{scheme}://{host}{/tail*}?v={videoId}' },
  { key: 'playlist', main: '{scheme}://{host}{/tail*}?list={list}{&listType}' },
  {
    key: 'user-uploads',
    main: '{scheme}://{host}{/tail*}?listType={uploads}&list={user}',
    checks: { uploads: userUploadsListTypeRegex },
  },
  { key: 'other', main: '{scheme}://{host}{/tail*}' },
])

// A channel avatar names its size after `=s`.
const favicons = faviconRows([
  {
    key: 'icon',
    main: 'https://yt3.googleusercontent.com/{+image}=s900-{options}',
    aliases: ['https://yt3.googleusercontent.com/{+image}=s{size}-{options}'],
    checks: { size: digitsRegex },
  },
  {
    key: 'icon',
    main: 'https://yt3.ggpht.com/{+image}=s900-{options}',
    aliases: ['https://yt3.ggpht.com/{+image}=s{size}-{options}'],
    checks: { size: digitsRegex },
  },
])

export const youtubeFeeds = defineFeedUrls('youtube', feeds, { checks: feedChecks })

export const youtubePages = definePageUrls(pages, {
  hosts,
  checks: pageChecks,
  lenient: { trailingSlash: true },
})

export const youtubeFavicons = defineFaviconUrls('youtube', favicons)

export const youtube = definePlatform({
  hosts,
  feeds: youtubeFeeds,
  pages: youtubePages,
  favicons: youtubeFavicons,
})
