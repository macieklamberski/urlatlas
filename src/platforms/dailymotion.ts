import { isLocale } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['dailymotion.com', 'www.dailymotion.com'] }

// A channel outside [\w-], such as news.tv, has no /rss/channel/ feed: it answers 404.
const channelRegex = /^[\w-]+$/
// A username is three or more letters, digits, underscores or hyphens.
const usernameRegex = /^[a-zA-Z0-9_-]{3,}$/

// `/rss/trending` reads before `/rss/{username}`, so a user named trending gets that feed.
const feeds = defineFeedUrls(
  'dailymotion',
  [
    { key: 'trending', main: 'https://www.dailymotion.com/rss/trending' },
    { key: 'playlist', main: 'https://www.dailymotion.com/rss/playlist/{id}' },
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
    {
      key: 'search',
      main: 'https://www.dailymotion.com/rss/{sort}/lang/{language}/search/{query}/{page}',
    },
    // A group feed, which no page links since groups left the site.
    { key: 'group', main: 'https://www.dailymotion.com/rss/group/{id}/{page}' },
  ],
  {
    checks: { language: isLocale, channel: channelRegex, username: usernameRegex },
  },
)

export const dailymotion = {
  hosts,
  feeds,
} satisfies Platform
