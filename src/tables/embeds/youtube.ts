import type { UrlMainOptions } from 'urlmason'
import { defineEmbedUrls, withEmbedMethods } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import {
  ampersandlessRegex,
  getBrandDomainCheck,
  getRegionHostCheck,
  wordOrHyphenRegex,
} from '../../utils/urls.js'

// YouTube's own domain under any ending, bare or behind `www.`. `youtube.co`, `youtube.be` and
// `youtube.com.br` each answer 301 to the same path on `www.youtube.com`.
const brandHostCheck = getBrandDomainCheck('youtube', { subdomains: ['', 'www'] })

// A channel ID is UC and then word characters and hyphens.
export const youtubeChannelIdRegex = /^UC[\w-]+$/

// An Invidious or Piped instance runs on any host, which opens on its software's name.
const frontendHostRegex = /^(?:invidious|piped)\..+$/

// The 2008 site ran a host per country, as `br.youtube.com` and `uk.youtube.com`, which old Flash
// embeds still name. Each answers 301 to the same path on `www.youtube.com`.
const countryHostCheck = getRegionHostCheck('youtube.com')

// The hosts that serve the embed routes: YouTube's own, its country hosts and its
// privacy-enhanced host, and the Invidious and Piped instances, which serve YouTube's routes for
// the same video IDs and read as YouTube's own player. `web1.nyc.youtube.com` no longer resolves,
// and old feeds still carry its Flash player.
const embedHosts = {
  exact: [
    brandHostCheck,
    'm.youtube.com',
    'music.youtube.com',
    countryHostCheck,
    'web1.nyc.youtube.com',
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
  channelId: youtubeChannelIdRegex,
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
// length.
const embeds = embedRows([
  {
    key: 'live-stream',
    main: 'https://www.youtube.com/embed/live_stream?channel={channelId}',
    aliases: ['{scheme}://{host}/embed/live_stream?channel={channelId}'],
    page: { main: 'https://www.youtube.com/channel/{channelId}' },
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
    page: { main: 'https://www.youtube.com/user/{user}' },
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
    page: { main: 'https://www.youtube.com/playlist?list={list}' },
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
      // A watch or share link spells its start as `t`, in the query or the fragment, and an embed
      // as `t` or `time_continue` in the query, or `t` in the fragment. The player ignores them all
      // and reads `start`, in whole seconds only: `t=90` starts at 90, while `1m30s` or `1:04`
      // moves over as written and starts at 0, as it did as `t`. A `start` beside a `t` wins. A
      // fragment's offset can carry options glued on with `?` or `&`, as `#t=98?wmode=opaque`, and
      // the offset ends there.
      `{scheme}://{host}/watch?v={videoId}&start={start}&t={t}${offsetQuery}`,
      `{scheme}://{host}/watch?v={videoId}&start={start}${offsetQuery}#t={t}?{+settings}`,
      `{scheme}://{host}/watch?v={videoId}&start={start}${offsetQuery}#t={t}&{+settings}`,
      `{scheme}://{host}/watch?v={videoId}&start={start}${offsetQuery}#t={t}`,
      `{scheme}://{host}/watch?v={videoId}&t={start}${offsetQuery}`,
      `{scheme}://{host}/watch?v={videoId}${offsetQuery}#t={start}?{+settings}`,
      `{scheme}://{host}/watch?v={videoId}${offsetQuery}#t={start}&{+settings}`,
      `{scheme}://{host}/watch?v={videoId}${offsetQuery}#t={start}`,
      `https://youtu.be/{videoId}?start={start}&t={t}${offsetQuery}`,
      `https://youtu.be/{videoId}?start={start}${offsetQuery}#t={t}?{+settings}`,
      `https://youtu.be/{videoId}?start={start}${offsetQuery}#t={t}&{+settings}`,
      `https://youtu.be/{videoId}?start={start}${offsetQuery}#t={t}`,
      `https://youtu.be/{videoId}?t={start}${offsetQuery}`,
      'https://youtu.be/{videoId}{?end,list,index,clip,clipt,playlist,loop}#t={start}?{+settings}',
      'https://youtu.be/{videoId}{?end,list,index,clip,clipt,playlist,loop}#t={start}&{+settings}',
      'https://youtu.be/{videoId}{?end,list,index,clip,clipt,playlist,loop}#t={start}',
      `{scheme}://{host}/embed/{videoId}?start={start}&t={t}${offsetQuery}`,
      `{scheme}://{host}/embed/{videoId}?start={start}&time_continue={t}${offsetQuery}`,
      `{scheme}://{host}/embed/{videoId}?t={start}${offsetQuery}`,
      `{scheme}://{host}/embed/{videoId}?time_continue={start}${offsetQuery}`,
      `{scheme}://{host}/embed/{videoId}?start={start}${offsetQuery}#t={t}?{+settings}`,
      `{scheme}://{host}/embed/{videoId}?start={start}${offsetQuery}#t={t}&{+settings}`,
      `{scheme}://{host}/embed/{videoId}?start={start}${offsetQuery}#t={t}`,
      '{scheme}://{host}/embed/{videoId}{?end,list,index,clip,clipt,playlist,loop}#t={start}?{+settings}',
      '{scheme}://{host}/embed/{videoId}{?end,list,index,clip,clipt,playlist,loop}#t={start}&{+settings}',
      '{scheme}://{host}/embed/{videoId}{?end,list,index,clip,clipt,playlist,loop}#t={start}',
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
      // Fast Youtube plays a video at this route alone.
      `https://tube.rvere.com/embed?v={videoId}${playerAltQuery}`,
      `{scheme}://{host}/embed/shorts/{videoId}${playerQuery}`,
      `{scheme}://{host}/apiplayer?video_id={videoId}${playerAltQuery}`,
      '{scheme}://{host}/watch#!v={videoId}',
      '{scheme}://{host}/watch#!v={videoId}&{+settings}',
      '{scheme}://{host}/user/{user}#p/{+grid}/{videoId}',
      '{scheme}://{host}/embed/{videoId}&{settings}',
      '{scheme}://{host}/v/{videoId}&{settings}',
      // Feeds glue options onto the ID with `\u0026`, the JavaScript escape of `&`, or with `u0026`
      // where the backslash is lost. A URL parser reads the backslash as a slash.
      '{scheme}://{host}/embed/{videoId}/u0026t={start}/u0026{settings}',
      '{scheme}://{host}/embed/{videoId}/u0026t={start}',
      '{scheme}://{host}/embed/{videoId}/u0026list={list}/u0026{settings}',
      '{scheme}://{host}/embed/{videoId}/u0026list={list}',
      '{scheme}://{host}/embed/{videoId}/u0026{settings}',
      '{scheme}://{host}/embed/{videoId}u0026t={start}',
      '{scheme}://{host}/embed/{videoId}u0026amp;t={start}',
      '{scheme}://{host}/embed/{videoId}u0026amp;list={list}',
      '{scheme}://{host}/embed/{videoId}u0026list={list}',
      '{scheme}://{host}/embed/{videoId}u0026{settings}',
      `https://youtu.be/{videoId}${playerQuery}`,
      `https://youtube.googleapis.com/v/{videoId}${playerQuery}`,
      'https://youtube.googleapis.com/v/{videoId}&{settings}',
    ],
    page: { main: 'https://www.youtube.com/watch?v={videoId}' },
  },
  // Feeds glue a video's whole address behind `/embed/` in place of its ID, as
  // `/embed/https://youtu.be/{id}`, and YouTube plays nothing there.
  {
    key: 'video',
    main: 'https://www.youtube.com/embed/{+url}',
    aliases: ['{scheme}://{host}/embed/{+url}'],
    unwrap: 'url',
  },
  {
    key: 'flash-playlist',
    main: 'https://www.youtube.com/p/{flashList}',
    aliases: ['{scheme}://{host}/p/{flashList}', '{scheme}://{host}/p/{flashList}&{settings}'],
    page: { main: 'https://www.youtube.com/playlist?list=PL{flashList}' },
  },
])

// Embed code escapes its `&` as `&amp;` or `&#038;`, once or twice, and every spelling reads as
// `&`.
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

const embedTable = defineEmbedUrls(embeds, embedOptions)

// The Flash playlist row reads `/p/{flashList}`, and the playlist it names is the PL list of the
// same ID, so its main URL and its build are the playlist row's. Only the playlist row writes
// `videoseries`, so an ordinary `videoseries?list=` URL still reads as a playlist.
// TODO: Revisit once urlmason has value transforms, urlmason#267.
const buildEmbedUrl: typeof embedTable.buildUrl = (key, values, options) => {
  if (key !== 'flash-playlist') {
    return embedTable.buildUrl(key, values, options)
  }

  const playlistValues = { list: `PL${values?.flashList}` }

  // A row filter names the Flash row, which the playlist build never reaches.
  return embedTable.buildUrl('playlist', playlistValues, { ...options, select: undefined })
}

const getMainEmbedUrl = (url: string, options?: UrlMainOptions): string | undefined => {
  const read = embedTable.readUrl(url, options)

  if (read?.key !== 'flash-playlist') {
    return embedTable.getMainUrl(url, options)
  }

  return buildEmbedUrl(read.key, read.values, options)
}

export const youtube = withEmbedMethods(embedTable, {
  buildUrl: buildEmbedUrl,
  getMainUrl: getMainEmbedUrl,
})
