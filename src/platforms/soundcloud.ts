import { defineTable } from 'urlmason'
import { defineFaviconUrls } from '../utils/favicons.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { faviconRows, feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex, wordOrHyphenRegex, wordRegex } from '../utils/urls.js'

const hosts = { exact: ['soundcloud.com', 'www.soundcloud.com', 'm.soundcloud.com'] }

// A user or playlist id is digits, and a word in its place answers 400 or 404.
const checks = { userId: digitsRegex, playlistId: digitsRegex }

// The widget names its item by a URL in `url=`: an API reference on `api` or `api-v2`, over http or
// https, or a page on any page host. A track, playlist or user ID is digits, and a page's segments
// are a permalink's letters, digits, underscores and hyphens, so a file such as robots.txt is no
// page. A private track's token is `s-` followed by word characters.
const apiOriginRegex = /^https?:\/\/api(?:-v2)?\.soundcloud\.com$/
const pageOriginRegex = /^https?:\/\/(?:www\.|m\.)?soundcloud\.com$/

const embedChecks = {
  trackId: digitsRegex,
  playlistId: digitsRegex,
  userId: digitsRegex,
  apiOrigin: apiOriginRegex,
  pageOrigin: pageOriginRegex,
  username: wordOrHyphenRegex,
  track: wordOrHyphenRegex,
  set: wordOrHyphenRegex,
  secret_token: /^s-\w+$/,
  code: wordRegex,
}

const feeds = feedRows([
  {
    key: 'tracks',
    main: 'https://feeds.soundcloud.com/users/soundcloud:users:{userId}/sounds.rss',
    aliases: [
      // The user path without sounds.rss serves the same feed.
      'https://feeds.soundcloud.com/users/soundcloud:users:{userId}',
    ],
  },
  {
    key: 'playlist',
    main: 'https://feeds.soundcloud.com/playlists/soundcloud:sets:{playlistId}/sounds.rss',
    aliases: [
      // The same feed without sounds.rss, and with playlists in place of sets.
      'https://feeds.soundcloud.com/playlists/soundcloud:sets:{playlistId}',
      'https://feeds.soundcloud.com/playlists/soundcloud:playlists:{playlistId}/sounds.rss',
    ],
  },
])

// A permalink holds only letters, digits, underscores and hyphens, so robots.txt is no user.
const pages = pageRows([
  {
    key: 'user',
    main: '{scheme}://{host}/{username}{/tail*}',
    checks: { username: wordOrHyphenRegex },
  },
])

// The parameters a widget keeps: a private item's token and the track a list starts on.
const widgetQuery = '{&secret_token,start_track}'

// The widget on w.soundcloud.com is the player: the site answers `x-frame-options: SAMEORIGIN`,
// so a framed page shows nothing. The widget plays a reference on `api-v2`, over http, or spelled
// as the URN `soundcloud:tracks:{id}`, its colons escaped or not, as it plays the plain one.
// player.soundcloud.com served the Flash player under the same `url=` and has no DNS record, and
// old posts still carry it. A page on www or m plays as the page on the apex, and a private
// track's token in the page's path is the widget's `secret_token`. The widget answers 404 for a
// page URL with a trailing slash, so the main URL writes none. A share link on on.soundcloud.com
// redirects to the page it names, and the widget plays it as its `url=`.
const embeds = pageRows([
  {
    key: 'track',
    main: `https://w.soundcloud.com/player/?url=https://api.soundcloud.com/tracks/{trackId}${widgetQuery}`,
    aliases: [
      `https://w.soundcloud.com/player/?url={apiOrigin}/tracks/{trackId}${widgetQuery}`,
      `https://w.soundcloud.com/player/?url={apiOrigin}/tracks/soundcloud:tracks:{trackId}${widgetQuery}`,
      `https://w.soundcloud.com/player/?url={apiOrigin}/tracks/soundcloud%253Atracks%253A{trackId}${widgetQuery}`,
      `{scheme}://player.soundcloud.com/player.swf?url={apiOrigin}/tracks/{trackId}${widgetQuery}`,
    ],
  },
  {
    key: 'playlist',
    main: `https://w.soundcloud.com/player/?url=https://api.soundcloud.com/playlists/{playlistId}${widgetQuery}`,
    aliases: [
      `https://w.soundcloud.com/player/?url={apiOrigin}/playlists/{playlistId}${widgetQuery}`,
      `{scheme}://player.soundcloud.com/player.swf?url={apiOrigin}/playlists/{playlistId}${widgetQuery}`,
    ],
  },
  {
    key: 'user',
    main: `https://w.soundcloud.com/player/?url=https://api.soundcloud.com/users/{userId}${widgetQuery}`,
    aliases: [
      `https://w.soundcloud.com/player/?url={apiOrigin}/users/{userId}${widgetQuery}`,
      `{scheme}://player.soundcloud.com/player.swf?url={apiOrigin}/users/{userId}${widgetQuery}`,
    ],
  },
  {
    key: 'playlist',
    main: `https://w.soundcloud.com/player/?url=https://soundcloud.com/{username}/sets/{set}${widgetQuery}`,
    aliases: [
      `https://w.soundcloud.com/player/?url={pageOrigin}/{username}/sets/{set}${widgetQuery}`,
      `{scheme}://player.soundcloud.com/player.swf?url={pageOrigin}/{username}/sets/{set}${widgetQuery}`,
      '{scheme}://{host}/{username}/sets/{set}',
    ],
  },
  {
    key: 'track',
    main: `https://w.soundcloud.com/player/?url=https://soundcloud.com/{username}/{track}${widgetQuery}`,
    aliases: [
      `https://w.soundcloud.com/player/?url={pageOrigin}/{username}/{track}${widgetQuery}`,
      `{scheme}://player.soundcloud.com/player.swf?url={pageOrigin}/{username}/{track}${widgetQuery}`,
      '{scheme}://{host}/{username}/{track}/{secret_token}',
      '{scheme}://{host}/{username}/{track}',
    ],
  },
  {
    key: 'user',
    main: `https://w.soundcloud.com/player/?url=https://soundcloud.com/{username}${widgetQuery}`,
    aliases: [
      `https://w.soundcloud.com/player/?url={pageOrigin}/{username}${widgetQuery}`,
      `{scheme}://player.soundcloud.com/player.swf?url={pageOrigin}/{username}${widgetQuery}`,
      '{scheme}://{host}/{username}',
    ],
  },
  {
    key: 'share',
    main: `https://w.soundcloud.com/player/?url=https://on.soundcloud.com/{code}${widgetQuery}`,
    aliases: ['{scheme}://on.soundcloud.com/{code}'],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  hosts,
  checks: embedChecks,
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

const imageHosts = { exact: [/^i\d+\.sndcdn\.com$/] }

// A track or playlist with its own artwork carries an `artworks-` image instead.
// An avatar comes in named sizes, `-large` at 100 pixels up to `-t500x500`. `-original` is the
// upload as it was, so it is read as written.
const favicons = faviconRows([
  {
    key: 'icon',
    main: '{scheme}://{host}/avatars-{image}-t500x500.{extension}',
    aliases: ['{scheme}://{host}/avatars-{image}-{size}.{extension}'],
    checks: { size: /^(?:mini|tiny|small|badge|t67x67|large|t300x300|crop)$/ },
  },
  { key: 'icon', main: '{scheme}://{host}/avatars-{image}' },
])

export const soundcloud = definePlatform({
  hosts,
  feeds: defineFeedUrls('soundcloud', feeds, { checks }),
  pages: definePageUrls(pages, { hosts, checks }),
  embeds: /* @__PURE__ */ defineTable(embeds, embedOptions),
  favicons: defineFaviconUrls('soundcloud', favicons, { hosts: imageHosts }),
})
