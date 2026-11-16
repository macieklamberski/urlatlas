import { isLocale, parseUrl } from 'trousse'
import type { Platform, PlatformFeedTable } from '../types.js'
import { definePlatformFeeds } from '../utils/feeds.js'

const hosts = ['dailymotion.com', 'www.dailymotion.com']

const searchLanguageRegex = /^\/rss\/[^/]+\/lang\/([^/]+)\/search\//i

// `/rss/trending` reads before `/rss/{username}`, so a user named trending gets that feed.
const feeds = definePlatformFeeds([
  { key: 'dailymotion:trending', template: 'https://www.dailymotion.com/rss/trending' },
  { key: 'dailymotion:playlist', template: 'https://www.dailymotion.com/rss/playlist/{id}' },
  { key: 'dailymotion:search', template: 'https://www.dailymotion.com/rss/search/{query}' },
  { key: 'dailymotion:channel', template: 'https://www.dailymotion.com/rss/channel/{channel}' },
  { key: 'dailymotion:videos', template: 'https://www.dailymotion.com/rss/{username}' },
  {
    key: 'dailymotion:videos',
    template: 'https://www.dailymotion.com/rss/user/{username}',
    isAlias: true,
  },
  // The legacy routes take a page number, and the first page serves the same videos as the feed
  // without one. A search there also names its sort and language.
  {
    key: 'dailymotion:videos',
    template: 'https://www.dailymotion.com/rss/user/{username}/{page}',
  },
  { key: 'dailymotion:playlist', template: 'https://www.dailymotion.com/rss/playlist/{id}/{page}' },
  {
    key: 'dailymotion:search',
    template: 'https://www.dailymotion.com/rss/{sort}/lang/{language}/search/{query}/{page}',
  },
  // A group feed, which no page links since groups left the site.
  { key: 'dailymotion:group', template: 'https://www.dailymotion.com/rss/group/{id}/{page}' },
])

const getFeedHint: PlatformFeedTable['getFeedHint'] = (url) => {
  const language = parseUrl(url)?.pathname.match(searchLanguageRegex)?.[1]

  if (language && !isLocale(language)) {
    return
  }

  return feeds.getFeedHint(url)
}

export const dailymotion = {
  hosts,
  feeds,
  getFeedHint,
} satisfies Platform
