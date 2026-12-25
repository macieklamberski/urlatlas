import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedSpellings } from '../../types.js'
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
    'http://store.steampowered.com/feeds/news/app/12345/',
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
    'http://steamcommunity.com/groups/examplegroup/rss',
  ],
]

describe('steam', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(steam, [value, expected], false)
    })

    it('should return undefined for the global news feed', () => {
      const value = 'https://store.steampowered.com/feeds/news.xml'

      expect(steam.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a word in place of the app id', () => {
      const value = 'https://store.steampowered.com/feeds/news/app/example/'

      expect(steam.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an app id followed by a letter', () => {
      const value = 'https://store.steampowered.com/feeds/news/app/12345x/'

      expect(steam.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a word in place of the news hub app id', () => {
      const value = 'https://store.steampowered.com/feeds/newshub/app/example'

      expect(steam.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a word in place of the app id on a www store host', () => {
      const value = 'https://www.store.steampowered.com/feeds/news/app/example/'

      expect(steam.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a word in place of the clan id', () => {
      const value = 'https://store.steampowered.com/feeds/news/group/example'

      expect(steam.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a word in place of the news hub clan id', () => {
      const value = 'https://store.steampowered.com/feeds/newshub/group/example'

      expect(steam.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an app page', () => {
      const value = 'https://store.steampowered.com/app/12345/'

      expect(steam.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a group page', () => {
      const value = 'https://steamcommunity.com/groups/examplegroup'

      expect(steam.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a store feed path on the community host', () => {
      const value = 'https://steamcommunity.com/feeds/news/app/12345/'

      expect(steam.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a group feed path on the store host', () => {
      const value = 'https://store.steampowered.com/groups/examplegroup/rss'

      expect(steam.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/feeds/news/app/12345/'

      expect(steam.getFeedHint(value)).toBeUndefined()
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

      expect(steam.getFeedUrl('news', { values: value })).toBe(expected)
    })

    it('should return undefined for the news feed of a word in place of the app id', () => {
      const value = { appId: 'example' }

      expect(steam.getFeedUrl('news', { values: value })).toBeUndefined()
    })

    it('should build the community news feed of an app id', () => {
      const value = { game: '12345' }
      const expected = 'https://steamcommunity.com/games/12345/rss'

      expect(steam.getFeedUrl('community-news', { values: value })).toBe(expected)
    })

    it('should build the community news feed of a game name', () => {
      const value = { game: 'ExampleGame' }
      const expected = 'https://steamcommunity.com/games/ExampleGame/rss'

      expect(steam.getFeedUrl('community-news', { values: value })).toBe(expected)
    })

    it('should build the feed of a group', () => {
      const value = { group: 'ExampleGroup' }
      const expected = 'https://steamcommunity.com/groups/ExampleGroup/rss'

      expect(steam.getFeedUrl('group', { values: value })).toBe(expected)
    })

    it('should build the news feed of a group', () => {
      const value = { clanId: '12345' }
      const expected = 'https://store.steampowered.com/feeds/news/group/12345'

      expect(steam.getFeedUrl('group-news', { values: value })).toBe(expected)
    })

    it('should return undefined for the group news feed of a word in place of the clan id', () => {
      const value = { clanId: 'example' }

      expect(steam.getFeedUrl('group-news', { values: value })).toBeUndefined()
    })

    it('should build the feed of a news collection', () => {
      const value = { collection: 'sales' }
      const expected = 'https://store.steampowered.com/feeds/news/collection/sales'

      expect(steam.getFeedUrl('news-collection', { values: value })).toBe(expected)
    })

    it('should build the daily deals feed', () => {
      const expected = 'https://store.steampowered.com/feeds/daily_deals.xml'

      expect(steam.getFeedUrl('daily-deals')).toBe(expected)
    })

    it('should build the new releases feed', () => {
      const expected = 'https://store.steampowered.com/feeds/newreleases.xml'

      expect(steam.getFeedUrl('new-releases')).toBe(expected)
    })

    it('should build the weekly top sellers feed', () => {
      const expected = 'https://store.steampowered.com/feeds/weeklytopsellers.xml'

      expect(steam.getFeedUrl('weekly-top-sellers')).toBe(expected)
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

      expect(steam.getFeedSpellings('news', { values: value })).toEqual(expected)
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

      expect(steam.getFeedSpellings('group-news', { values: value })).toEqual(expected)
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

      expect(steam.getFeedSpellings('news-collection', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(steam, [value, expected], false)
    })

    it('should write an app news feed without the trailing slash as its main URL', () => {
      const value = 'https://store.steampowered.com/feeds/news/app/12345'
      const expected = 'https://store.steampowered.com/feeds/news/app/12345/'

      expect(steam.getMainFeedUrl(value)).toBe(expected)
    })

    it('should keep a community news feed, which is no alias of the app feed', () => {
      const value = 'https://steamcommunity.com/games/12345/rss'

      expect(steam.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for a word in place of the news hub app id', () => {
      const value = 'https://store.steampowered.com/feeds/newshub/app/example'

      expect(steam.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
