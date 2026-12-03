import { describe, expect, it } from 'bun:test'
import type { FaviconEntry, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type {
  FeedClaimCase,
  FeedMainUrlCase,
  PageCase,
  PlayerCase,
  PlayerMainUrlCase,
} from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectMainUrl, expectRead } from './cases.js'
import { steam } from './steam.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://store.steampowered.com/feeds/news/app/12345/', { key: 'steam:news' }],
  [
    'https://store.steampowered.com/feeds/news/app/12345/?snr=1_2108_9__2107',
    { key: 'steam:news' },
  ],
  ['https://store.steampowered.com/feeds/news/app/12345/Example_Game', { key: 'steam:news' }],
  ['https://store.steampowered.com/feeds/newshub/app/12345', { key: 'steam:news' }],
  ['https://store.steampowered.com/feeds/newshub/app/12345?cc=FR&l=french', { key: 'steam:news' }],
  ['https://steamcommunity.com/games/12345/rss', { key: 'steam:community-news' }],
  ['https://steamcommunity.com/games/ExampleGame/rss', { key: 'steam:community-news' }],
  ['https://steamcommunity.com/groups/examplegroup/rss', { key: 'steam:group' }],
  ['http://steamcommunity.com/groups/examplegroup/rss', { key: 'steam:group' }],
  ['https://store.steampowered.com/feeds/news/group/12345', { key: 'steam:group-news' }],
  [
    'https://store.steampowered.com/feeds/news/group/12345?cc=HK&l=schinese',
    { key: 'steam:group-news' },
  ],
  ['https://store.steampowered.com/feeds/news/group/12345/Example', { key: 'steam:group-news' }],
  ['https://store.steampowered.com/feeds/newshub/group/12345', { key: 'steam:group-news' }],
  ['https://store.steampowered.com/feeds/news/collection/sales', { key: 'steam:news-collection' }],
  [
    'https://store.steampowered.com/feeds/news/collection/sales?cc=HK&l=schinese',
    { key: 'steam:news-collection' },
  ],
  [
    'https://store.steampowered.com/feeds/news/collection/sales/Example',
    { key: 'steam:news-collection' },
  ],
  [
    'https://store.steampowered.com/feeds/newshub/collection/sales',
    { key: 'steam:news-collection' },
  ],
  ['https://store.steampowered.com/feeds/daily_deals.xml', { key: 'steam:daily-deals' }],
  ['https://store.steampowered.com/feeds/newreleases.xml', { key: 'steam:new-releases' }],
  [
    'https://store.steampowered.com/feeds/weeklytopsellers.xml',
    { key: 'steam:weekly-top-sellers' },
  ],
  [
    'https://store.steampowered.com/feeds/weeklytopsellers.xml?utm_campaign=link&utm_medium=organic',
    { key: 'steam:weekly-top-sellers' },
  ],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://store.steampowered.com/feeds/news/app/12345', { key: 'steam:news' }],
  ['https://steamcommunity.com/games/12345/rss/', { key: 'steam:community-news' }],
  ['https://steamcommunity.com/groups/examplegroup/rss/', { key: 'steam:group' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://store.steampowered.com/feeds/news/app/12345/Example_Game',
    'https://store.steampowered.com/feeds/news/app/12345/',
  ],
  [
    'https://store.steampowered.com/feeds/newshub/app/12345',
    'https://store.steampowered.com/feeds/news/app/12345/',
  ],
  [
    'https://store.steampowered.com/feeds/newshub/app/12345?cc=FR&l=french',
    'https://store.steampowered.com/feeds/news/app/12345/?cc=FR&l=french',
  ],
  [
    'http://store.steampowered.com/feeds/news/app/12345/',
    'https://store.steampowered.com/feeds/news/app/12345/',
  ],
  [
    'https://store.steampowered.com/feeds/news/group/12345/Example',
    'https://store.steampowered.com/feeds/news/group/12345',
  ],
  [
    'https://store.steampowered.com/feeds/newshub/group/12345',
    'https://store.steampowered.com/feeds/news/group/12345',
  ],
  [
    'https://store.steampowered.com/feeds/news/collection/sales/Example',
    'https://store.steampowered.com/feeds/news/collection/sales',
  ],
  [
    'https://store.steampowered.com/feeds/newshub/collection/sales',
    'https://store.steampowered.com/feeds/news/collection/sales',
  ],
  [
    'http://steamcommunity.com/groups/examplegroup/rss',
    'https://steamcommunity.com/groups/examplegroup/rss',
  ],
]

const pageCases: Array<PageCase> = [
  ['https://store.steampowered.com/app/730/Counter_Strike_2/', 'storeApp', { appId: '730' }],
  ['https://store.steampowered.com/app/730', 'storeApp', { appId: '730' }],
  ['https://store.steampowered.com/agecheck/app/730/', 'storeApp', { appId: '730' }],
  ['https://store.steampowered.com/news/app/730', 'storeApp', { appId: '730' }],
  ['https://store.steampowered.com/newshub/app/730', 'storeApp', { appId: '730' }],
  [
    'https://steamcommunity.com/app/730',
    'app',
    { host: 'steamcommunity.com', appId: '730', scheme: 'https' },
  ],
  ['https://Store.SteamPowered.com/app/730', 'storeApp', { appId: '730' }],
  ['https://steamcommunity.com/groups/Valve/', 'group', { group: 'Valve' }],
  ['https://steamcommunity.com/groups/Valve', 'group', { group: 'Valve' }],
  ['https://store.steampowered.com/news/group/12345', 'groupNews', { clanId: '12345' }],
  ['https://store.steampowered.com/news/collection/steam/', 'collection', { collection: 'steam' }],
  ['https://store.steampowered.com/news/group/example', 'news', {}],
  ['https://store.steampowered.com/', 'news', {}],
  ['https://store.steampowered.com/newshub/', 'news', {}],
  ['https://store.steampowered.com/news/', 'news', {}],
  ['https://store.steampowered.com/news/group/12345/', 'groupNews', { clanId: '12345' }],
  ['https://store.steampowered.com/news/collection/steam', 'collection', { collection: 'steam' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.steamcommunity.com/groups/Valve', 'group', { group: 'Valve' }],
  ['https://store.steampowered.com/news/App/730', 'storeApp', { appId: '730' }],
  ['https://steamcommunity.com/Groups/Valve/', 'group', { group: 'Valve' }],
  ['https://store.steampowered.com/News/', 'news', {}],
]

const refusedPageValues: Array<string> = [
  'https://store.steampowered.com/groups/Valve',
  'https://store.steampowered.com/app/portal',
  'https://store.steampowered.com/app/620x',
  'https://steamcommunity.com/',
  'https://example.com/app/730',
  'https://store.steampowered.com/about/',
  'https://store.steampowered.com/feeds/newshub/app/12345',
  'https://store.steampowered.com/feeds/newshub/app/12345?cc=FR&l=french',
  'https://store.steampowered.com/feeds/news/app/example/',
  'not-a-url',
]

const playerCases: Array<PlayerCase> = [
  ['https://store.steampowered.com/widget/355060/', 'app', { appId: '355060' }],
  [
    'https://store.steampowered.com/widget/249610/30245/',
    'app',
    { appId: '249610', subId: '30245' },
  ],
  ['https://store.steampowered.com/app/355060/', 'app', { appId: '355060' }],
  [
    'https://store.steampowered.com/app/355060/Sebastien_Loeb_Rally_EVO/',
    'app',
    { appId: '355060', slug: 'Sebastien_Loeb_Rally_EVO' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://store.steampowered.com/widget/355060', 'app', { appId: '355060' }],
]

const refusedPlayerValues: Array<string> = [
  'https://store.steampowered.com/widget/half-life/',
  'https://store.steampowered.com/widget/355060/abc',
  'https://store.steampowered.com/widget/news',
  'https://store.steampowered.com/Widget/355060/',
  'https://store.steampowered.com/sub/62345/',
  'https://evil.test/widget/355060',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://store.steampowered.com/widget/249610/30245/?t=Top-down%2C%202.5D%20action&l=german',
    'https://store.steampowered.com/widget/249610/30245/',
  ],
  [
    'https://store.steampowered.com/app/355060/Sebastien_Loeb_Rally_EVO/',
    'https://store.steampowered.com/widget/355060/',
  ],
  ['http://store.steampowered.com/widget/355060/', 'https://store.steampowered.com/widget/355060/'],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://store.steampowered.com/widget/355060', 'https://store.steampowered.com/widget/355060/'],
]

describe('steam', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(steam, [value, expected], false)
    })

    it('should return undefined for the global news feed', () => {
      const value = 'https://store.steampowered.com/feeds/news.xml'

      expect(steam.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a word in place of the app id', () => {
      const value = 'https://store.steampowered.com/feeds/news/app/example/'

      expect(steam.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an app id followed by a letter', () => {
      const value = 'https://store.steampowered.com/feeds/news/app/12345x/'

      expect(steam.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a word in place of the news hub app id', () => {
      const value = 'https://store.steampowered.com/feeds/newshub/app/example'

      expect(steam.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a word in place of the app id on a www store host', () => {
      const value = 'https://www.store.steampowered.com/feeds/news/app/example/'

      expect(steam.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a word in place of the clan id', () => {
      const value = 'https://store.steampowered.com/feeds/news/group/example'

      expect(steam.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a word in place of the news hub clan id', () => {
      const value = 'https://store.steampowered.com/feeds/newshub/group/example'

      expect(steam.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an app page', () => {
      const value = 'https://store.steampowered.com/app/12345/'

      expect(steam.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a group page', () => {
      const value = 'https://steamcommunity.com/groups/examplegroup'

      expect(steam.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a store feed path on the community host', () => {
      const value = 'https://steamcommunity.com/feeds/news/app/12345/'

      expect(steam.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a group feed path on the store host', () => {
      const value = 'https://store.steampowered.com/groups/examplegroup/rss'

      expect(steam.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/feeds/news/app/12345/'

      expect(steam.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(steam, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the news feed of an app', () => {
      const value = { appId: '12345' }
      const expected = 'https://store.steampowered.com/feeds/news/app/12345/'

      expect(steam.feeds.getFeedUrl('news', { values: value })).toBe(expected)
    })

    it('should return undefined for the news feed of a word in place of the app id', () => {
      const value = { appId: 'example' }

      expect(steam.feeds.getFeedUrl('news', { values: value })).toBeUndefined()
    })

    it('should build the community news feed of an app id', () => {
      const value = { game: '12345' }
      const expected = 'https://steamcommunity.com/games/12345/rss'

      expect(steam.feeds.getFeedUrl('community-news', { values: value })).toBe(expected)
    })

    it('should build the community news feed of a game name', () => {
      const value = { game: 'ExampleGame' }
      const expected = 'https://steamcommunity.com/games/ExampleGame/rss'

      expect(steam.feeds.getFeedUrl('community-news', { values: value })).toBe(expected)
    })

    it('should build the feed of a group', () => {
      const value = { group: 'ExampleGroup' }
      const expected = 'https://steamcommunity.com/groups/ExampleGroup/rss'

      expect(steam.feeds.getFeedUrl('group', { values: value })).toBe(expected)
    })

    it('should return undefined for the group feed without a group', () => {
      const value = {}

      expect(steam.feeds.getFeedUrl('group', { values: value })).toBeUndefined()
    })

    it('should build the news feed of a group', () => {
      const value = { clanId: '12345' }
      const expected = 'https://store.steampowered.com/feeds/news/group/12345'

      expect(steam.feeds.getFeedUrl('group-news', { values: value })).toBe(expected)
    })

    it('should return undefined for the group news feed of a word in place of the clan id', () => {
      const value = { clanId: 'example' }

      expect(steam.feeds.getFeedUrl('group-news', { values: value })).toBeUndefined()
    })

    it('should build the feed of a news collection', () => {
      const value = { collection: 'sales' }
      const expected = 'https://store.steampowered.com/feeds/news/collection/sales'

      expect(steam.feeds.getFeedUrl('news-collection', { values: value })).toBe(expected)
    })

    it('should build the daily deals feed', () => {
      const expected = 'https://store.steampowered.com/feeds/daily_deals.xml'

      expect(steam.feeds.getFeedUrl('daily-deals')).toBe(expected)
    })

    it('should build the new releases feed', () => {
      const expected = 'https://store.steampowered.com/feeds/newreleases.xml'

      expect(steam.feeds.getFeedUrl('new-releases')).toBe(expected)
    })

    it('should build the weekly top sellers feed', () => {
      const expected = 'https://store.steampowered.com/feeds/weeklytopsellers.xml'

      expect(steam.feeds.getFeedUrl('weekly-top-sellers')).toBe(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the app news feed under news and under newshub', () => {
      const value = { appId: '12345' }
      const expected: FeedSpellings = {
        uri: [
          'https://store.steampowered.com/feeds/news/app/12345/',
          'https://store.steampowered.com/feeds/newshub/app/12345',
        ],
        hint: { key: 'steam:news' },
      }

      expect(steam.feeds.getFeedSpellings('news', { values: value })).toEqual(expected)
    })

    it('should return the group news feed under news and under newshub', () => {
      const value = { clanId: '12345' }
      const expected: FeedSpellings = {
        uri: [
          'https://store.steampowered.com/feeds/news/group/12345',
          'https://store.steampowered.com/feeds/newshub/group/12345',
        ],
        hint: { key: 'steam:group-news' },
      }

      expect(steam.feeds.getFeedSpellings('group-news', { values: value })).toEqual(expected)
    })

    it('should return the collection feed under news and under newshub', () => {
      const value = { collection: 'sales' }
      const expected: FeedSpellings = {
        uri: [
          'https://store.steampowered.com/feeds/news/collection/sales',
          'https://store.steampowered.com/feeds/newshub/collection/sales',
        ],
        hint: { key: 'steam:news-collection' },
      }

      expect(steam.feeds.getFeedSpellings('news-collection', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(steam, [value, expected], false)
    })

    it('should keep an app news feed already on its main URL', () => {
      const value = 'https://store.steampowered.com/feeds/news/app/12345/'

      expect(getMainFeedUrl(value, [steam])).toBe(value)
    })

    it('should write an app news feed without the trailing slash as its main URL', () => {
      const value = 'https://store.steampowered.com/feeds/news/app/12345'
      const expected = 'https://store.steampowered.com/feeds/news/app/12345/'

      expect(getMainFeedUrl(value, [steam])).toBe(expected)
    })

    it('should keep a group news feed already on its main URL', () => {
      const value = 'https://store.steampowered.com/feeds/news/group/12345'

      expect(getMainFeedUrl(value, [steam])).toBe(value)
    })

    it('should keep a community news feed, which is no alias of the app feed', () => {
      const value = 'https://steamcommunity.com/games/12345/rss'

      expect(getMainFeedUrl(value, [steam])).toBe(value)
    })

    it('should return undefined for a word in place of the news hub app id', () => {
      const value = 'https://store.steampowered.com/feeds/newshub/app/example'

      expect(getMainFeedUrl(value, [steam])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(steam.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(steam.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://www.steamcommunity.com/Groups/Valve'
      const page = steam.pages.readUrl(value)

      expect(page?.key).toBe('group')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(steam.pages, [value, key, params], true)
      })
    })
  })

  describe('embeds', () => {
    it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(steam.embeds, [value, key, params], false)
    })

    it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
      expect(steam.embeds.readUrl(value)).toBeUndefined()
    })

    it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(steam.embeds, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
        expectRead(steam.embeds, [value, key, params], true)
      })

      it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainUrl(steam.embeds, [value, expected], true)
      })
    })
  })

  describe('favicons', () => {
    it('should build the API URL of an app with the value its field fills', () => {
      const value = { appId: '620' }
      const expected: FaviconEntry = {
        uri: 'https://api.steampowered.com/ICommunityService/GetApps/v1/?appids[0]=620',
        key: 'api',
        pointers: ['/response/apps/0/icon'],
        value: 'icon',
      }

      expect(steam.favicons.getFaviconEntry('api', { values: value })).toEqual(expected)
    })

    it('should build the icon of an app from its hash', () => {
      const value = {
        appId: '620',
        icon: '25a5a16b2423bf7487ac5340b5b0948cef48c5f8',
      }
      const expected =
        'https://shared.fastly.steamstatic.com/community_assets/images/apps/620/25a5a16b2423bf7487ac5340b5b0948cef48c5f8.jpg'

      expect(steam.favicons.getFaviconUrl('icon', { values: value })).toBe(expected)
    })

    it('should build no icon without its hash', () => {
      const value = { appId: '620' }

      expect(steam.favicons.getFaviconUrl('icon', { values: value })).toBeUndefined()
    })
  })
})
