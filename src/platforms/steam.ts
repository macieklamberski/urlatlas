import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['store.steampowered.com', 'steamcommunity.com'] }

// A store app or clan id is digits: /feeds/news/app/{word}/ answers 404 and
// /feeds/news/group/{word} an empty feed. The community feed takes a game's name too, as
// /games/CSGO/rss.
const checks = { appId: digitsRegex, clanId: digitsRegex }

// The app page links /feeds/news/app/{id}/. The news hub path and a trailing name serve the same
// feed, for an app, a group and a collection alike. The community /games/{id}/rss carries the
// same announcements under its own guids.
const feeds = [
  {
    key: 'news',
    main: 'https://store.steampowered.com/feeds/news/app/{appId}/',
    aliases: [
      'https://store.steampowered.com/feeds/news/app/{appId}/{appName}',
      'https://store.steampowered.com/feeds/newshub/app/{appId}',
    ],
  },
  { key: 'community-news', main: 'https://steamcommunity.com/games/{game}/rss' },
  { key: 'group', main: 'https://steamcommunity.com/groups/{group}/rss' },
  {
    key: 'group-news',
    main: 'https://store.steampowered.com/feeds/news/group/{clanId}',
    aliases: [
      'https://store.steampowered.com/feeds/news/group/{clanId}/{name}',
      'https://store.steampowered.com/feeds/newshub/group/{clanId}',
    ],
  },
  {
    key: 'news-collection',
    main: 'https://store.steampowered.com/feeds/news/collection/{collection}',
    aliases: [
      'https://store.steampowered.com/feeds/news/collection/{collection}/{name}',
      'https://store.steampowered.com/feeds/newshub/collection/{collection}',
    ],
  },
  { key: 'daily-deals', main: 'https://store.steampowered.com/feeds/daily_deals.xml' },
  { key: 'new-releases', main: 'https://store.steampowered.com/feeds/newreleases.xml' },
  {
    key: 'weekly-top-sellers',
    main: 'https://store.steampowered.com/feeds/weeklytopsellers.xml',
  },
] as const

const pages = [] as const

export const steam = {
  hosts,
  feeds: defineFeedUrls('steam', feeds, { checks }),
  pages: defineUrls(pages, { checks }),
} satisfies Platform
