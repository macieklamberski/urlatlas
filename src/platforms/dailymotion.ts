import { isLocale, isLocaleOrRegion } from 'trousse'
import { defineTable } from 'urlmason'
import { defineFaviconUrls } from '../utils/favicons.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { faviconRows, feedRows, pageRows } from '../utils/rows.js'
import { wordOrHyphenRegex } from '../utils/urls.js'

const hosts = { exact: ['dailymotion.com', 'www.dailymotion.com'] }

// The embed route serves on each country host. Listed one by one: dailymotion.de is no
// Dailymotion host. The kids, beta, yacast, betaplayer and openvideo hosts served the player
// until they were retired, and old posts still carry them: a retired host reads as the player it
// named, and the main URL writes the one that plays.
const playerHosts = {
  exact: [
    'dailymotion.com',
    'dailymotion.co.uk',
    'dailymotion.es',
    'dailymotion.fr',
    'dailymotion.it',
    'kids.dailymotion.com',
    'beta.dailymotion.com',
    'yacast.dailymotion.com',
    'betaplayer.dailymotion.com',
    'openvideo.dailymotion.com',
  ],
}

// A username is three or more letters, digits, underscores or hyphens.
const usernameRegex = /^[a-zA-Z0-9_-]{3,}$/

// A channel outside [\w-], such as news.tv, has no /rss/channel/ feed: it answers 404.
const checks = { language: isLocale, channel: wordOrHyphenRegex, username: usernameRegex }

// A share URL appends `_` and a title slug to an id, and an id has no `_`. An old Flash player
// URL glues its query onto the id with `&` and no `?`, so an id has no `&` either.
const videoIdRegex = /^[^_&]+$/

const embedChecks = { language: isLocaleOrRegion, id: videoIdRegex }

// `/rss/trending` reads before `/rss/{username}`, so a user named trending gets that feed.
const feeds = feedRows([
  { key: 'trending', main: 'https://www.dailymotion.com/rss/trending' },
  { key: 'playlist', main: 'https://www.dailymotion.com/rss/playlist/{id}' },
  // Removal candidate: a feed of the reader's own search.
  { key: 'search', main: 'https://www.dailymotion.com/rss/search/{query}' },
  { key: 'channel', main: 'https://www.dailymotion.com/rss/channel/{channel}' },
  {
    key: 'videos',
    main: 'https://www.dailymotion.com/rss/{username}',
    aliases: ['https://www.dailymotion.com/rss/user/{username}'],
  },
  // The legacy routes take a page number, and the first page serves the same videos as the feed
  // without one. A search there also names its sort and language.
  { key: 'videos', main: 'https://www.dailymotion.com/rss/user/{username}/{page}' },
  { key: 'playlist', main: 'https://www.dailymotion.com/rss/playlist/{id}/{page}' },
  // Removal candidate: a feed of the reader's own search.
  {
    key: 'search',
    main: 'https://www.dailymotion.com/rss/{sort}/lang/{language}/search/{query}/{page}',
  },
  // A group feed, which no page links since groups left the site.
  { key: 'group', main: 'https://www.dailymotion.com/rss/group/{id}/{page}' },
])

// The older /user/{name} address still serves the user's page. A share URL appends a title slug
// to a playlist id, and the feed answers with it as well.
const pages = pageRows([
  {
    key: 'trending',
    main: 'https://www.dailymotion.com',
    aliases: ['https://www.dailymotion.com/trending'],
  },
  {
    key: 'playlist',
    main: 'https://www.dailymotion.com/playlist/{id}{/tail*}',
    checks: { id: wordOrHyphenRegex },
  },
  {
    key: 'video',
    main: 'https://www.dailymotion.com/video/{id}_{slug}',
    checks: { id: videoIdRegex },
  },
  { key: 'video', main: 'https://www.dailymotion.com/video/{id}', checks: { id: videoIdRegex } },
  { key: 'search', main: 'https://www.dailymotion.com/search/{query}{/tail*}' },
  { key: 'channel', main: 'https://www.dailymotion.com/channel/{channel}{/tail*}' },
  {
    key: 'user',
    main: 'https://www.dailymotion.com/{username}',
    aliases: ['https://www.dailymotion.com/user/{username}'],
  },
])

const imageHosts = { exact: [/^s\d+\.dmcdn\.net$/] }

// An account without an avatar gets the generic silhouette under /d/.
const favicons = faviconRows([
  { key: 'placeholder', main: '{scheme}://{host}/d/{image}/{size}' },
  {
    key: 'api',
    main: 'https://api.dailymotion.com/user/{username}?fields=avatar_720_url',
    isBuildOnly: true,
    pointers: ['/avatar_720_url'],
  },
  // The API answers with the literal key `owner.avatar_720_url`, not a nested owner.
  {
    key: 'api',
    main: 'https://api.dailymotion.com/playlist/{id}?fields=owner.avatar_720_url',
    isBuildOnly: true,
    pointers: ['/owner.avatar_720_url'],
  },
])

// The parameters a video player keeps: where it starts, whether it loops, and the playlist it
// plays in.
const videoQuery = '{?startTime,loop,playlist}'
// The same parameters behind the `video` a row writes itself.
const videoAltQuery = '{&startTime,loop,playlist}'

// The embed route answers 302 to geo.dailymotion.com/player.html, which answers 403 off
// Dailymotion's allowlist. The player id `xpiw2`, the one in Dailymotion's documentation, plays
// anywhere. The video rows sit above the playlist rows, so a video inside a playlist is a video.
// A video or playlist page plays the same video in a frame, and `dai.ly` answers 301 to the video
// page. A two- or three-letter language in front of the route names the same video.
const embeds = pageRows([
  {
    key: 'video',
    main: `https://geo.dailymotion.com/player/xpiw2.html?video={id}${videoAltQuery}`,
    aliases: [
      `https://geo.dailymotion.com/player.html?video={id}${videoAltQuery}`,
      `https://geo.dailymotion.com/player/{player}.html?video={id}${videoAltQuery}`,
      `{scheme}://{host}/embed/video/{id}_{slug}${videoQuery}`,
      `{scheme}://{host}/embed/video/{id}${videoQuery}`,
      `{scheme}://{host}/embed/{language}/video/{id}${videoQuery}`,
      `{scheme}://{host}/swf/{id}${videoQuery}`,
      `{scheme}://{host}/swf/video/{id}${videoQuery}`,
      '{scheme}://{host}/swf/{id}&{settings}',
      '{scheme}://{host}/swf/video/{id}&{settings}',
      `{scheme}://{host}/embed?video={id}${videoAltQuery}`,
      `{scheme}://{host}/video/{id}_{slug}${videoQuery}`,
      `{scheme}://{host}/video/{id}${videoQuery}`,
      `{scheme}://{host}/{language}/video/{id}_{slug}${videoQuery}`,
      `{scheme}://{host}/{language}/video/{id}${videoQuery}`,
      `https://dai.ly/{id}${videoQuery}`,
    ],
  },
  {
    key: 'playlist',
    main: 'https://geo.dailymotion.com/player/xpiw2.html?playlist={id}',
    aliases: [
      'https://geo.dailymotion.com/player.html?playlist={id}_{slug}',
      'https://geo.dailymotion.com/player.html?playlist={id}',
      'https://geo.dailymotion.com/player/{player}.html?playlist={id}',
      '{scheme}://{host}/embed/playlist/{id}_{slug}',
      '{scheme}://{host}/embed/playlist/{id}',
      '{scheme}://{host}/embed/{language}/playlist/{id}_{slug}',
      '{scheme}://{host}/embed/{language}/playlist/{id}',
      '{scheme}://{host}/playlist/{id}_{slug}',
      '{scheme}://{host}/playlist/{id}',
      '{scheme}://{host}/{language}/playlist/{id}_{slug}',
      '{scheme}://{host}/{language}/playlist/{id}',
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  hosts: playerHosts,
  checks: embedChecks,
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const dailymotion = definePlatform({
  hosts,
  feeds: defineFeedUrls('dailymotion', feeds, { checks, lenient: { trailingSlash: true } }),
  pages: definePageUrls(pages, { checks, lenient: { trailingSlash: true, textCase: true } }),
  embeds: /* @__PURE__ */ defineTable(embeds, embedOptions),
  favicons: defineFaviconUrls('dailymotion', favicons, { hosts: imageHosts }),
})
