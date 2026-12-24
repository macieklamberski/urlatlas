import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { wordOrHyphenRegex, wordRegex } from '../../utils/urls.js'
import { youtubeChannelIdRegex } from '../embeds/youtube.js'

export const hosts = {
  exact: [
    'youtube.com',
    'www.youtube.com',
    'm.youtube.com',
    'music.youtube.com',
    'youtu.be',
    'www.youtu.be',
  ],
}

// Watch Later, Liked videos and the Music likes are private, and a mix is generated per viewer, so
// none of them has a feed. RDCLAK lists are curated YouTube Music playlists, not mixes.
const feedlessListRegex = /^(?:WL|LL|LM|RD(?!CLAK).*)$/

// Exported so a reader of a page's `list` value can tell a playlist with a feed from one without.
export const isYoutubeFeedPlaylistId = (value: string): boolean => {
  return !feedlessListRegex.test(value)
}

// The list type that names a playlist in `list`. An embed's `user_uploads` names a username there,
// and `search` a search query.
const playlistListTypeRegex = /^playlist$/i
const userUploadsListTypeRegex = /^user_uploads$/i

// A channel page may carry a format suffix, as `.rss`, and a video ID is word characters and
// hyphens. A page of any kind may carry a playlist in `list`.
const pageChecks = {
  channelId: youtubeChannelIdRegex,
  format: wordRegex,
  videoId: wordOrHyphenRegex,
  list: isYoutubeFeedPlaylistId,
  listType: playlistListTypeRegex,
}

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
  // `videoseries`, `playlist` and `live_stream` name no video, and would read as an ID in the rows
  // of the video paths. All these rows sit below the rows of `v`, since YouTube plays the video in
  // `v` over the one in the path.
  {
    key: 'playlist',
    main: '{scheme}://{host}/playlist?list={list}{&listType}',
    aliases: [
      '{scheme}://{host}/watch/videoseries?list={list}{&listType}',
      '{scheme}://{host}/v/videoseries?list={list}{&listType}',
      '{scheme}://{host}/e/videoseries?list={list}{&listType}',
      '{scheme}://{host}/watch/playlist?list={list}{&listType}',
      '{scheme}://{host}/v/playlist?list={list}{&listType}',
      '{scheme}://{host}/e/playlist?list={list}{&listType}',
    ],
  },
  {
    key: 'user-uploads',
    main: '{scheme}://{host}/embed?listType={uploads}&list={user}',
    aliases: [
      '{scheme}://{host}/watch/videoseries?listType={uploads}&list={user}',
      '{scheme}://{host}/v/videoseries?listType={uploads}&list={user}',
      '{scheme}://{host}/e/videoseries?listType={uploads}&list={user}',
    ],
    checks: { uploads: userUploadsListTypeRegex },
  },
  {
    key: 'playlist',
    main: '{scheme}://{host}/v/videoseries',
    aliases: [
      '{scheme}://{host}/watch/videoseries',
      '{scheme}://{host}/e/videoseries',
      '{scheme}://{host}/watch/playlist',
      '{scheme}://{host}/v/playlist',
      '{scheme}://{host}/e/playlist',
    ],
  },
  {
    key: 'live-stream',
    main: '{scheme}://{host}/embed/live_stream?channel={channelId}',
    aliases: [
      '{scheme}://{host}/watch/live_stream?channel={channelId}',
      '{scheme}://{host}/v/live_stream?channel={channelId}',
      '{scheme}://{host}/e/live_stream?channel={channelId}',
    ],
  },
  {
    key: 'live-stream',
    main: '{scheme}://{host}/embed/live_stream',
    aliases: [
      '{scheme}://{host}/watch/live_stream',
      '{scheme}://{host}/v/live_stream',
      '{scheme}://{host}/e/live_stream',
    ],
  },
  {
    key: 'watch',
    main: '{scheme}://{host}/watch?v={videoId}{&list,listType}',
    aliases: [
      '{scheme}://{host}/watch/{videoId}{?list,listType}',
      '{scheme}://{host}/v/{videoId}{?list,listType}',
      '{scheme}://{host}/e/{videoId}{?list,listType}',
    ],
  },
  {
    key: 'watch',
    main: '{scheme}://{host}/watch?v={videoId}',
    aliases: [
      '{scheme}://{host}/watch/{videoId}',
      '{scheme}://{host}/v/{videoId}',
      '{scheme}://{host}/e/{videoId}',
    ],
  },
  { key: 'playlist', main: '{scheme}://{host}{/tail*}?list={list}{&listType}' },
  {
    key: 'user-uploads',
    main: '{scheme}://{host}{/tail*}?listType={uploads}&list={user}',
    checks: { uploads: userUploadsListTypeRegex },
  },
  { key: 'post', main: '{scheme}://{host}/post/{postId}' },
  { key: 'other', main: '{scheme}://{host}{/tail*}' },
])

export const youtube = definePageUrls(pages, {
  hosts,
  checks: pageChecks,
  lenient: { textCase: true, trailingSlash: true },
})
