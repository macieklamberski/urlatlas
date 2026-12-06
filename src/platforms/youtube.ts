import type { UrlMainOptions } from 'urlmason'
import { defineEmbedUrls } from '../utils/embeds.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { embedRows, feedRows, urlRows } from '../utils/rows.js'
import { ampersandlessRegex, wordOrHyphenRegex, wordRegex } from '../utils/urls.js'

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
  channelId: channelIdRegex,
  format: wordRegex,
  videoId: wordOrHyphenRegex,
  list: isYoutubeFeedPlaylistId,
  listType: playlistListTypeRegex,
}

// YouTube's own autodiscovery always uses `channel_id`, read as the whole channel ID. The playlists
// derived from a channel are built from the part of its ID after the UC.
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
const pages = urlRows([
  {
    key: 'channel',
    main: '{scheme}://{host}/channel/{channelId}.{format}{/tail*}{?list,listType}',
  },
  { key: 'channel', main: '{scheme}://{host}/channel/{channelId}.{format}{/tail*}' },
  { key: 'channel', main: '{scheme}://{host}/channel/{channelId}{/tail*}{?list,listType}' },
  { key: 'channel', main: '{scheme}://{host}/channel/{channelId}{/tail*}' },
  { key: 'live-stream', main: '{scheme}://{host}/embed/live_stream?channel={channelId}' },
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

// An Invidious or Piped instance runs on any host, which opens on its software's name.
const frontendHostRegex = /^(?:invidious|piped)\..+$/

// The hosts that serve the embed routes: YouTube's own and its privacy-enhanced host, and the
// Invidious and Piped instances, which serve YouTube's routes for the same video IDs.
const embedHosts = {
  exact: [
    'youtube.com',
    'www.youtube.com',
    'm.youtube.com',
    'music.youtube.com',
    'youtube-nocookie.com',
    'www.youtube-nocookie.com',
    frontendHostRegex,
    'invidio.us', // Invidious
    'yewtu.be', // Invidious
    'inv.nadeko.net', // Invidious
    'inv.riverside.rocks', // Invidious
  ],
}

// A video ID is eleven word characters or hyphens, and a playlist ID word characters and hyphens. A
// Flash playlist ID is a PL list without its prefix, and ends at the `&` that glues on options.
const embedChecks = {
  videoId: /^[\w-]{11}$/,
  channelId: channelIdRegex,
  list: wordOrHyphenRegex,
  flashList: ampersandlessRegex,
  user: wordOrHyphenRegex,
}

// The parameters a player keeps: where it starts and ends, the playlist it plays in, a clip, and
// looping, which needs `playlist`.
const playerQuery = '{?start,end,list,index,clip,clipt,playlist,loop}'
// The same parameters behind the `v` a row writes itself.
const playerAltQuery = '{&start,end,list,index,clip,clipt,playlist,loop}'
// The same parameters behind a start a row writes itself.
const offsetQuery = '{&end,list,index,clip,clipt,playlist,loop}'

// The embed route is the player. A watch page, a Short and a live page play the same video in a
// frame, and `youtu.be`, `/video/` and `/w/` answer 301 or 303 to the watch page. `/v/` and `/e/`
// are the Flash era's player paths, and `youtube.googleapis.com/v/` its other host, which answers
// 404 today and old Blogger feeds still carry. A Flash URL often glues its query onto the id with
// `&` and no `?`, as `/v/{id}&hl=en`, and an embed does too, as `/embed/{id}&t=6s`. A live stream
// embed names its channel. `/apiplayer` is the Flash API's chromeless player, and `/embed/shorts/`
// cues nothing. The 2010 site kept the video in the fragment, as `/watch#!v={id}` and a channel's
// grid `/user/{name}#p/u/1/{id}`. `/watch?vi={id}` names the video in `vi`, and answers 301 to the
// home page today. A playlist plays as `videoseries`, and an embed of a legacy username's uploads
// names the user in `list`, and the Flash player's `/p/` names a playlist without its PL prefix. A
// bare `videoseries` or `live_stream` names neither, and would read as a video ID of the same
// length. FC2's blog player shell on static.fc2.com builds the YouTube player of its `id`.
const embeds = embedRows([
  {
    key: 'live-stream',
    main: 'https://www.youtube.com/embed/live_stream?channel={channelId}',
    aliases: ['{scheme}://{host}/embed/live_stream?channel={channelId}'],
    page: 'https://www.youtube.com/channel/{channelId}',
  },
  {
    key: 'live-stream',
    main: 'https://www.youtube.com/embed/live_stream',
    aliases: ['{scheme}://{host}/embed/live_stream'],
  },
  {
    key: 'uploads',
    main: 'https://www.youtube.com/embed?listType=user_uploads&list={user}',
    aliases: ['{scheme}://{host}/embed?listType=user_uploads&list={user}'],
    page: 'https://www.youtube.com/user/{user}',
  },
  {
    key: 'playlist',
    main: 'https://www.youtube.com/embed/videoseries?list={list}',
    aliases: [
      '{scheme}://{host}/embed/videoseries?list={list}',
      '{scheme}://{host}/embed/playlist?list={list}',
      '{scheme}://{host}/embed?list={list}',
      '{scheme}://{host}/embed?listType=playlist&list={list}',
      '{scheme}://{host}/playlist?list={list}',
    ],
    page: 'https://www.youtube.com/playlist?list={list}',
  },
  {
    key: 'playlist',
    main: 'https://www.youtube.com/embed/videoseries',
    aliases: ['{scheme}://{host}/embed/videoseries'],
  },
  {
    key: 'video',
    main: `https://www.youtube.com/embed/{videoId}${playerQuery}`,
    aliases: [
      `{scheme}://{host}/embed/{videoId}${playerQuery}`,
      `{scheme}://{host}/watch?v={videoId}${playerAltQuery}`,
      // A share link copied with a slash before the ID is broken at its source: YouTube's watch
      // page reads the slash as the ID's first character and plays nothing.
      `{scheme}://{host}/watch?v=/{videoId}${playerAltQuery}`,
      // A watch or share link spells its start as `t`, in the query or the fragment, and an
      // Invidious or Piped embed as `t` or `time_continue`. The player ignores both and reads
      // `start`, in whole seconds only: `t=90` starts at 90, while `1m30s` or `1:04` moves over as
      // written and starts at 0, as it did as `t`. A `start` beside a `t` wins.
      `{scheme}://{host}/watch?v={videoId}&start={start}&t={t}${offsetQuery}`,
      `{scheme}://{host}/watch?v={videoId}&start={start}${offsetQuery}#t={t}`,
      `{scheme}://{host}/watch?v={videoId}&t={start}${offsetQuery}`,
      `{scheme}://{host}/watch?v={videoId}${offsetQuery}#t={start}`,
      `https://youtu.be/{videoId}?start={start}&t={t}${offsetQuery}`,
      `https://youtu.be/{videoId}?start={start}${offsetQuery}#t={t}`,
      `https://youtu.be/{videoId}?t={start}${offsetQuery}`,
      'https://youtu.be/{videoId}{?end,list,index,clip,clipt,playlist,loop}#t={start}',
      `{scheme}://{host}/embed/{videoId}?start={start}&t={t}${offsetQuery}`,
      `{scheme}://{host}/embed/{videoId}?start={start}&time_continue={t}${offsetQuery}`,
      `{scheme}://{host}/embed/{videoId}?t={start}${offsetQuery}`,
      `{scheme}://{host}/embed/{videoId}?time_continue={start}${offsetQuery}`,
      `{scheme}://{host}/shorts/{videoId}${playerQuery}`,
      `{scheme}://{host}/live/{videoId}${playerQuery}`,
      `{scheme}://{host}/v/{videoId}${playerQuery}`,
      `{scheme}://{host}/e/{videoId}${playerQuery}`,
      `{scheme}://{host}/video/{videoId}${playerQuery}`,
      `{scheme}://{host}/w/{videoId}${playerQuery}`,
      `{scheme}://{host}/watch/{videoId}${playerQuery}`,
      `{scheme}://{host}/watch_popup?v={videoId}${playerAltQuery}`,
      `{scheme}://{host}/watch?vi={videoId}${playerAltQuery}`,
      `{scheme}://{host}/embed/watch?v={videoId}${playerAltQuery}`,
      `{scheme}://{host}/embed/shorts/{videoId}${playerQuery}`,
      `{scheme}://{host}/apiplayer?video_id={videoId}${playerAltQuery}`,
      '{scheme}://{host}/watch#!v={videoId}',
      '{scheme}://{host}/watch#!v={videoId}&{+settings}',
      '{scheme}://{host}/user/{user}#p/{+grid}/{videoId}',
      '{scheme}://{host}/embed/{videoId}&{settings}',
      '{scheme}://{host}/v/{videoId}&{settings}',
      `https://youtu.be/{videoId}${playerQuery}`,
      `https://youtube.googleapis.com/v/{videoId}${playerQuery}`,
      'https://youtube.googleapis.com/v/{videoId}&{settings}',
      '{scheme}://static.fc2.com/misc/blog/view/ext_youtube_player.html?id={videoId}',
    ],
    page: 'https://www.youtube.com/watch?v={videoId}',
  },
  {
    key: 'flash-playlist',
    main: 'https://www.youtube.com/p/{flashList}',
    aliases: ['{scheme}://{host}/p/{flashList}', '{scheme}://{host}/p/{flashList}&{settings}'],
    page: 'https://www.youtube.com/playlist?list=PL{flashList}',
  },
])

// An embed keeps no parameter and no fragment its rows do not name. Embed code escapes its `&`
// as `&amp;` or `&#038;`, once or twice, and every spelling reads as `&`.
const embedOptions = {
  hosts: embedHosts,
  checks: embedChecks,
  isFragmentKept: false,
  isQueryKept: false,
  lenient: {
    ampersandEntity: true,
    hostWww: true,
    slashRun: true,
    textCase: true,
    trailingSlash: true,
  },
}

const embedTable = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)

// The Flash playlist row reads `/p/{flashList}`, and the playlist it names is the PL list of the
// same ID, so its main URL is the playlist row's. Only the playlist row writes `videoseries`, so an
// ordinary `videoseries?list=` URL still reads as a playlist.
// TODO: Revisit once urlmason has value transforms, urlmason#267.
const getMainEmbedUrl = (url: string, options?: UrlMainOptions): string | undefined => {
  const read = embedTable.readUrl(url, options)

  if (read?.key !== 'flash-playlist') {
    return embedTable.getMainUrl(url, options)
  }

  const values = { list: `PL${read.values.flashList}` }

  return embedTable.buildUrl('playlist', values, options)
}

export const youtube = definePlatform({
  hosts,
  feeds: defineFeedUrls('youtube', feeds, { checks: feedChecks }),
  pages: definePageUrls(pages, {
    hosts,
    checks: pageChecks,
    lenient: { textCase: true, trailingSlash: true },
  }),
  embeds: { ...embedTable, getMainUrl: getMainEmbedUrl },
})
