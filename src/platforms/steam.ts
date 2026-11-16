import { getPathSegments, isAnyOf } from 'trousse'
import { definePlatformFeeds, type PlatformFeedTable } from '../feeds.js'
import { digitsRegex } from '../utils.js'

const storeHosts = ['store.steampowered.com']
const communityHosts = ['steamcommunity.com']
const hosts = [...storeHosts, ...communityHosts]

// The app page links /feeds/news/app/{id}/. The news hub path and a trailing name serve the same
// feed, for an app, a group and a collection alike. The community /games/{id}/rss carries the
// same announcements under its own guids.
const feeds = definePlatformFeeds([
  { key: 'steam:news', template: 'https://store.steampowered.com/feeds/news/app/{appId}/' },
  {
    key: 'steam:news',
    template: 'https://store.steampowered.com/feeds/news/app/{appId}/{appName}',
    isAlias: true,
  },
  {
    key: 'steam:news',
    template: 'https://store.steampowered.com/feeds/newshub/app/{appId}',
    isAlias: true,
  },
  { key: 'steam:community-news', template: 'https://steamcommunity.com/games/{appId}/rss' },
  { key: 'steam:group', template: 'https://steamcommunity.com/groups/{group}/rss' },
  {
    key: 'steam:group-news',
    template: 'https://store.steampowered.com/feeds/news/group/{clanId}',
  },
  {
    key: 'steam:group-news',
    template: 'https://store.steampowered.com/feeds/news/group/{clanId}/{name}',
    isAlias: true,
  },
  {
    key: 'steam:group-news',
    template: 'https://store.steampowered.com/feeds/newshub/group/{clanId}',
    isAlias: true,
  },
  {
    key: 'steam:news-collection',
    template: 'https://store.steampowered.com/feeds/news/collection/{collection}',
  },
  {
    key: 'steam:news-collection',
    template: 'https://store.steampowered.com/feeds/news/collection/{collection}/{name}',
    isAlias: true,
  },
  {
    key: 'steam:news-collection',
    template: 'https://store.steampowered.com/feeds/newshub/collection/{collection}',
    isAlias: true,
  },
  { key: 'steam:daily-deals', template: 'https://store.steampowered.com/feeds/daily_deals.xml' },
  { key: 'steam:new-releases', template: 'https://store.steampowered.com/feeds/newreleases.xml' },
  {
    key: 'steam:weekly-top-sellers',
    template: 'https://store.steampowered.com/feeds/weeklytopsellers.xml',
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
  storeHosts,
  communityHosts,
  hosts,
  feeds,
  getFeedHint,
}
