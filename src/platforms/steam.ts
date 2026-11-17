import { getPathSegments, isAnyOf } from 'trousse'
import type { Platform, PlatformFeedTable } from '../types.js'
import { definePlatformFeeds } from '../utils/feeds.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['store.steampowered.com', 'steamcommunity.com'] }

// The app page links /feeds/news/app/{id}/. The news hub path and a trailing name serve the same
// feed, for an app, a group and a collection alike. The community /games/{id}/rss carries the
// same announcements under its own guids.
const feeds = definePlatformFeeds([
  {
    key: 'steam:news',
    main: 'https://store.steampowered.com/feeds/news/app/{appId}/',
    aliases: [
      'https://store.steampowered.com/feeds/news/app/{appId}/{appName}',
      'https://store.steampowered.com/feeds/newshub/app/{appId}',
    ],
  },
  { key: 'steam:community-news', main: 'https://steamcommunity.com/games/{appId}/rss' },
  { key: 'steam:group', main: 'https://steamcommunity.com/groups/{group}/rss' },
  {
    key: 'steam:group-news',
    main: 'https://store.steampowered.com/feeds/news/group/{clanId}',
    aliases: [
      'https://store.steampowered.com/feeds/news/group/{clanId}/{name}',
      'https://store.steampowered.com/feeds/newshub/group/{clanId}',
    ],
  },
  {
    key: 'steam:news-collection',
    main: 'https://store.steampowered.com/feeds/news/collection/{collection}',
    aliases: [
      'https://store.steampowered.com/feeds/news/collection/{collection}/{name}',
      'https://store.steampowered.com/feeds/newshub/collection/{collection}',
    ],
  },
  { key: 'steam:daily-deals', main: 'https://store.steampowered.com/feeds/daily_deals.xml' },
  { key: 'steam:new-releases', main: 'https://store.steampowered.com/feeds/newreleases.xml' },
  {
    key: 'steam:weekly-top-sellers',
    main: 'https://store.steampowered.com/feeds/weeklytopsellers.xml',
  },
])

// A store app or clan id is digits: /feeds/news/app/{word}/ answers 404 and
// /feeds/news/group/{word} an empty feed. The community feed also takes a game's name, as
// /games/CSGO/rss.
const getFeedHint: PlatformFeedTable['getFeedHint'] = (url) => {
  const hint = feeds.getFeedHint(url)
  const [, , , id] = getPathSegments(url)

  if (isAnyOf(hint?.key, ['steam:news', 'steam:group-news']) && !digitsRegex.test(id ?? '')) {
    return
  }

  return hint
}

export const steam = {
  hosts,
  feeds,
  getFeedHint,
} satisfies Platform
