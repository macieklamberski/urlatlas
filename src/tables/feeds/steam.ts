import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks } from '../pages/steam.js'

// The app page links /feeds/news/app/{id}/. The news hub path and a trailing name serve the same
// feed, for an app, a group and a collection alike. The community /games/{id}/rss carries the
// same announcements under its own guids.
const feeds = feedRows([
  {
    key: 'news',
    main: '{scheme}://store.steampowered.com/feeds/news/app/{appId}/',
    aliases: [
      '{scheme}://store.steampowered.com/feeds/news/app/{appId}/{appName}',
      '{scheme}://store.steampowered.com/feeds/newshub/app/{appId}',
    ],
  },
  { key: 'community-news', main: '{scheme}://steamcommunity.com/games/{game}/rss' },
  { key: 'group', main: '{scheme}://steamcommunity.com/groups/{group}/rss' },
  {
    key: 'group-news',
    main: '{scheme}://store.steampowered.com/feeds/news/group/{clanId}',
    aliases: [
      '{scheme}://store.steampowered.com/feeds/news/group/{clanId}/{name}',
      '{scheme}://store.steampowered.com/feeds/newshub/group/{clanId}',
    ],
  },
  {
    key: 'news-collection',
    main: '{scheme}://store.steampowered.com/feeds/news/collection/{collection}',
    aliases: [
      '{scheme}://store.steampowered.com/feeds/news/collection/{collection}/{name}',
      '{scheme}://store.steampowered.com/feeds/newshub/collection/{collection}',
    ],
  },
  { key: 'daily-deals', main: '{scheme}://store.steampowered.com/feeds/daily_deals.xml' },
  { key: 'new-releases', main: '{scheme}://store.steampowered.com/feeds/newreleases.xml' },
  {
    key: 'weekly-top-sellers',
    main: '{scheme}://store.steampowered.com/feeds/weeklytopsellers.xml',
  },
])

export const steam = defineFeedUrls('steam', feeds, { checks, lenient: { trailingSlash: true } })
