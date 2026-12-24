import { isLocale } from 'trousse'
import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { wordOrHyphenRegex } from '../../utils/urls.js'

export const hosts = { exact: ['dailymotion.com', 'www.dailymotion.com'] }

// A username is three or more letters, digits, underscores or hyphens.
const usernameRegex = /^[a-zA-Z0-9_-]{3,}$/

// A channel outside [\w-], such as news.tv, has no /rss/channel/ feed: it answers 404.
export const checks = { language: isLocale, channel: wordOrHyphenRegex, username: usernameRegex }

// A share URL appends `_` and a title slug to an id, and an id has no `_`. An old Flash player
// URL glues its query onto the id with `&` and no `?`, so an id has no `&` either.
export const videoIdRegex = /^[^_&]+$/

// The older /user/{name} address still serves the user's page. A share URL appends a title slug
// to a playlist id, and the feed answers with it as well.
const pages = urlRows([
  {
    key: 'trending',
    main: '{scheme}://www.dailymotion.com',
    aliases: ['{scheme}://www.dailymotion.com/trending'],
  },
  {
    key: 'playlist',
    main: '{scheme}://www.dailymotion.com/playlist/{id}{/tail*}',
    checks: { id: wordOrHyphenRegex },
  },
  {
    key: 'video',
    main: '{scheme}://www.dailymotion.com/video/{id}_{slug}',
    checks: { id: videoIdRegex },
  },
  { key: 'video', main: '{scheme}://www.dailymotion.com/video/{id}', checks: { id: videoIdRegex } },
  { key: 'search', main: '{scheme}://www.dailymotion.com/search/{query}{/tail*}' },
  { key: 'channel', main: '{scheme}://www.dailymotion.com/channel/{channel}{/tail*}' },
  {
    key: 'user',
    main: '{scheme}://www.dailymotion.com/{username}',
    aliases: ['{scheme}://www.dailymotion.com/user/{username}'],
  },
])

export const dailymotion = definePageUrls(pages, {
  checks,
  lenient: { trailingSlash: true, textCase: true },
})
