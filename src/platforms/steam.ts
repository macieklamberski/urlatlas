import { defineFaviconUrls } from '../utils/favicons.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { faviconRows, feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// `www.steamcommunity.com` answers 301 to the same page on the apex.
const hosts = { exact: ['store.steampowered.com', 'steamcommunity.com', 'www.steamcommunity.com'] }

// A store app or clan id is digits: /feeds/news/app/{word}/ answers 404 and
// /feeds/news/group/{word} an empty feed. The community feed takes a game's name too, as
// /games/CSGO/rss.
const checks = { appId: digitsRegex, clanId: digitsRegex }

// The app page links /feeds/news/app/{id}/. The news hub path and a trailing name serve the same
// feed, for an app, a group and a collection alike. The community /games/{id}/rss carries the
// same announcements under its own guids.
const feeds = feedRows([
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
])

// Both hosts serve an app's page, and the store's own listings belong to a store page alone. An
// age-gated store page redirects to /agecheck/app/{id}, and the store front links /newshub, which
// redirects to /news.
const pages = pageRows([
  {
    key: 'storeApp',
    main: 'https://store.steampowered.com/app/{appId}{/tail*}',
    aliases: [
      'https://store.steampowered.com/agecheck/app/{appId}{/tail*}',
      'https://store.steampowered.com/news/app/{appId}{/tail*}',
      'https://store.steampowered.com/newshub/app/{appId}{/tail*}',
    ],
  },
  {
    key: 'app',
    main: '{scheme}://{host}/app/{appId}{/tail*}',
    aliases: [
      '{scheme}://{host}/agecheck/app/{appId}{/tail*}',
      '{scheme}://{host}/news/app/{appId}{/tail*}',
      '{scheme}://{host}/newshub/app/{appId}{/tail*}',
    ],
  },
  { key: 'group', main: 'https://steamcommunity.com/groups/{group}{/tail*}' },
  { key: 'groupNews', main: 'https://store.steampowered.com/news/group/{clanId}{/tail*}' },
  {
    key: 'collection',
    main: 'https://store.steampowered.com/news/collection/{collection}{/tail*}',
  },
  {
    key: 'news',
    main: 'https://store.steampowered.com',
    aliases: [
      'https://store.steampowered.com/news{/tail*}',
      'https://store.steampowered.com/newshub{/tail*}',
    ],
  },
])

// The API gives the hash of an app's icon, which fills the icon row.
const favicons = faviconRows([
  {
    key: 'api',
    main: 'https://api.steampowered.com/ICommunityService/GetApps/v1/?appids[0]={appId}',
    isBuildOnly: true,
    pointers: ['/response/apps/0/icon'],
    value: 'icon',
  },
  {
    key: 'icon',
    main: 'https://shared.fastly.steamstatic.com/community_assets/images/apps/{appId}/{icon}.jpg',
  },
])

export const steamFeeds = defineFeedUrls('steam', feeds, {
  checks,
  lenient: { trailingSlash: true },
})

export const steamPages = definePageUrls(pages, { hosts, checks })

export const steamFavicons = defineFaviconUrls('steam', favicons)

export const steam = definePlatform({
  hosts,
  feeds: steamFeeds,
  pages: steamPages,
  favicons: steamFavicons,
})
