import { isLocale } from 'trousse'
import { defineFaviconUrls } from '../utils/favicons.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { faviconRows, feedRows, pageRows } from '../utils/rows.js'
import { wordOrHyphenRegex } from '../utils/urls.js'

const hosts = { exact: ['dailymotion.com', 'www.dailymotion.com'] }

// A username is three or more letters, digits, underscores or hyphens.
const usernameRegex = /^[a-zA-Z0-9_-]{3,}$/

// A channel outside [\w-], such as news.tv, has no /rss/channel/ feed: it answers 404.
const checks = { language: isLocale, channel: wordOrHyphenRegex, username: usernameRegex }

// A share URL appends `_` and a title slug to an id, and an id has no `_`. An old Flash player
// URL glues its query onto the id with `&` and no `?`, so an id has no `&` either.
export const videoIdRegex = /^[^_&]+$/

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

export const dailymotion = definePlatform({
  hosts,
  feeds: defineFeedUrls('dailymotion', feeds, { checks, lenient: { trailingSlash: true } }),
  pages: definePageUrls(pages, { checks, lenient: { trailingSlash: true, textCase: true } }),
  favicons: defineFaviconUrls('dailymotion', favicons, { hosts: imageHosts }),
})
