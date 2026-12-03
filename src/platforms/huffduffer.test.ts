import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry, FeedFormat, FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { huffduffer } from './huffduffer.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://huffduffer.com/new/rss', { key: 'huffduffer:new', format: 'rss' }],
  ['https://huffduffer.com/new/atom', { key: 'huffduffer:new', format: 'atom' }],
  ['https://huffduffer.com/new/json', { key: 'huffduffer:new', format: 'json' }],
  ['https://huffduffer.com/popular/rss', { key: 'huffduffer:popular', format: 'rss' }],
  ['https://huffduffer.com/popular/atom', { key: 'huffduffer:popular', format: 'atom' }],
  ['https://huffduffer.com/popular/json', { key: 'huffduffer:popular', format: 'json' }],
  [
    'https://huffduffer.com/search/rss?q=example+query',
    { key: 'huffduffer:search', format: 'rss' },
  ],
  ['https://huffduffer.com/search/atom?q=example', { key: 'huffduffer:search', format: 'atom' }],
  ['https://huffduffer.com/search/json?q=example', { key: 'huffduffer:search', format: 'json' }],
  ['https://huffduffer.com/alice/rss', { key: 'huffduffer:huffduffs', format: 'rss' }],
  ['https://huffduffer.com/alice/atom', { key: 'huffduffer:huffduffs', format: 'atom' }],
  ['https://huffduffer.com/alice/json', { key: 'huffduffer:huffduffs', format: 'json' }],
  ['https://huffduffer.com/alice/12345/related/rss', { key: 'huffduffer:related', format: 'rss' }],
  [
    'https://huffduffer.com/alice/12345/related/atom',
    { key: 'huffduffer:related', format: 'atom' },
  ],
  [
    'https://huffduffer.com/alice/12345/related/json',
    { key: 'huffduffer:related', format: 'json' },
  ],
  ['https://huffduffer.com/alice/collective/rss', { key: 'huffduffer:collective', format: 'rss' }],
  [
    'https://huffduffer.com/alice/collective/atom',
    { key: 'huffduffer:collective', format: 'atom' },
  ],
  [
    'https://huffduffer.com/alice/collective/json',
    { key: 'huffduffer:collective', format: 'json' },
  ],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['http://www.huffduffer.com/popular/atom', { key: 'huffduffer:popular', format: 'atom' }],
  ['https://huffduffer.com/AliceSmith/rss', { key: 'huffduffer:huffduffs', format: 'rss' }],
  ['http://www.huffduffer.com/alice/rss', { key: 'huffduffer:huffduffs', format: 'rss' }],
]

const feedNewCases: Array<[FeedFormat, string]> = [
  ['rss', 'https://huffduffer.com/new/rss'],
  ['atom', 'https://huffduffer.com/new/atom'],
  ['json', 'https://huffduffer.com/new/json'],
]

const feedPopularCases: Array<[FeedFormat, string]> = [
  ['rss', 'https://huffduffer.com/popular/rss'],
  ['atom', 'https://huffduffer.com/popular/atom'],
  ['json', 'https://huffduffer.com/popular/json'],
]

const feedSearchCases: Array<[FeedFormat, string]> = [
  ['rss', 'https://huffduffer.com/search/rss?q=example'],
  ['atom', 'https://huffduffer.com/search/atom?q=example'],
  ['json', 'https://huffduffer.com/search/json?q=example'],
]

const feedHuffduffsCases: Array<[FeedFormat, string]> = [
  ['rss', 'https://huffduffer.com/alice/rss'],
  ['atom', 'https://huffduffer.com/alice/atom'],
  ['json', 'https://huffduffer.com/alice/json'],
]

const feedRelatedCases: Array<[FeedFormat, string]> = [
  ['rss', 'https://huffduffer.com/alice/12345/related/rss'],
  ['atom', 'https://huffduffer.com/alice/12345/related/atom'],
  ['json', 'https://huffduffer.com/alice/12345/related/json'],
]

const feedCollectiveCases: Array<[FeedFormat, string]> = [
  ['rss', 'https://huffduffer.com/alice/collective/rss'],
  ['atom', 'https://huffduffer.com/alice/collective/atom'],
  ['json', 'https://huffduffer.com/alice/collective/json'],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://huffduffer.com/alice/rss', 'https://huffduffer.com/alice/rss'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://www.huffduffer.com/alice/rss', 'https://huffduffer.com/alice/rss'],
  ['https://www.huffduffer.com/alice/rss', 'https://huffduffer.com/alice/rss'],
  ['http://www.huffduffer.com/popular/atom', 'https://huffduffer.com/popular/atom'],
  ['https://huffduffer.com/AliceSmith/rss', 'https://huffduffer.com/alicesmith/rss'],
  ['https://huffduffer.com/ALICE/collective/json', 'https://huffduffer.com/alice/collective/json'],
]

const feedMainUrls = [
  'https://huffduffer.com/new/rss',
  'https://huffduffer.com/popular/atom',
  'https://huffduffer.com/search/rss?q=example%20query',
  'https://huffduffer.com/alice/rss',
  'https://huffduffer.com/alice/12345/related/json',
  'https://huffduffer.com/alice/collective/atom',
]

const feedLeftAloneUrls = [
  'https://huffduffer.com/alice/collective/rss/',
  'https://huffduffer.com/alice/collective/rss/',
  'http://www.huffduffer.com/alice',
  'http://example.com/alice/rss',
]

const pageCases: Array<PageCase> = [
  ['https://huffduffer.com/alice', 'profile', { username: 'alice' }],
  ['https://huffduffer.com/alice/rss', 'profile', { username: 'alice' }],
  ['https://huffduffer.com/alice/12345', 'huffduff', { username: 'alice', id: '12345' }],
  ['https://huffduffer.com/alice/12345/related', 'related', { username: 'alice', id: '12345' }],
  ['https://huffduffer.com/alice/12345abc', 'profile', { username: 'alice' }],
  ['https://huffduffer.com/alice/collective', 'collective', { username: 'alice' }],
  ['https://huffduffer.com/popular', 'popular', {}],
  ['https://huffduffer.com/search?q=example+query', 'search', { query: 'example query' }],
  ['https://huffduffer.com/', 'home', {}],
  ['https://huffduffer.com/alice/123456', 'huffduff', { username: 'alice', id: '123456' }],
  ['https://huffduffer.com/search', 'search', {}],
  ['https://huffduffer.com/alicesmith', 'profile', { username: 'alicesmith' }],
  ['https://huffduffer.com/AliceSmith/12345', 'huffduff', { username: 'AliceSmith', id: '12345' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.huffduffer.com/alice', 'profile', { username: 'alice' }],
  ['http://www.huffduffer.com/alice', 'profile', { username: 'alice' }],
]

const refusedPageValues: Array<string> = [
  'https://www.alice.huffduffer.com/alice',
  'https://example.com/alice',
  'https://example.com/',
  'not-a-url',
]

describe('huffduffer', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = huffduffer.feeds.readUrl(value)

      expect(huffduffer.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://huffduffer.com/alice'

      expect(huffduffer.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an episode page', () => {
      const value = 'https://huffduffer.com/alice/12345'

      expect(huffduffer.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a related page', () => {
      const value = 'https://huffduffer.com/alice/12345/related'

      expect(huffduffer.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a collective page', () => {
      const value = 'https://huffduffer.com/alice/collective'

      expect(huffduffer.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the home page', () => {
      const value = 'https://huffduffer.com/'

      expect(huffduffer.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user path in a format the table does not hold', () => {
      const value = 'https://huffduffer.com/alice/xml'

      expect(huffduffer.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path below a tag of a user', () => {
      const value = 'https://huffduffer.com/alice/tags/music/rss'

      expect(huffduffer.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/alice/rss'

      expect(huffduffer.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a related feed of an id that is not digits', () => {
      const value = 'https://huffduffer.com/alice/latest/related/rss'

      expect(huffduffer.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return the collective hint for a collective feed of a user named popular', () => {
      const value = 'https://huffduffer.com/popular/collective/rss'
      const expected: FeedHint = {
        key: 'huffduffer:collective',
        format: 'rss',
      }

      expect(huffduffer.feeds.getFeedHint(value)).toEqual(expected)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(huffduffer.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedNewCases)('should build the %s feed of new huffduffs', (format, expected) => {
      const value = {}

      expect(huffduffer.feeds.getFeedUrl('new', { values: value, format })).toBe(expected)
    })

    it.each(feedPopularCases)(
      'should build the %s feed of popular huffduffs',
      (format, expected) => {
        const value = {}

        expect(huffduffer.feeds.getFeedUrl('popular', { values: value, format })).toBe(expected)
      },
    )

    it.each(feedSearchCases)('should build the %s feed of a search', (format, expected) => {
      const value = { query: 'example' }

      expect(huffduffer.feeds.getFeedUrl('search', { values: value, format })).toBe(expected)
    })

    it('should encode a space, an ampersand and a plus in a search query', () => {
      const value = { query: 'rock & roll+jazz' }
      const expected = 'https://huffduffer.com/search/rss?q=rock%20%26%20roll%2Bjazz'

      expect(huffduffer.feeds.getFeedUrl('search', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should return undefined for the search feed without a query', () => {
      const value = {}
      const feedUrl = huffduffer.feeds.getFeedUrl('search', { values: value, format: 'rss' })

      expect(feedUrl).toBeUndefined()
    })

    it('should return undefined for the search feed of an empty query', () => {
      const value = { query: '' }
      const feedUrl = huffduffer.feeds.getFeedUrl('search', { values: value, format: 'rss' })

      expect(feedUrl).toBeUndefined()
    })

    it.each(feedHuffduffsCases)('should build the %s feed of a user', (format, expected) => {
      const value = { username: 'alice' }

      expect(huffduffer.feeds.getFeedUrl('huffduffs', { values: value, format })).toBe(expected)
    })

    it('should write a username in lowercase', () => {
      const value = { username: 'AliceSmith' }
      const expected = 'https://huffduffer.com/alicesmith/rss'

      expect(huffduffer.feeds.getFeedUrl('huffduffs', { values: value, format: 'rss' })).toBe(
        expected,
      )
    })

    it('should build the feed of a user from the values of a huffduff page', () => {
      const value = {
        username: 'alice',
        id: '12345',
      }
      const expected = 'https://huffduffer.com/alice/rss'

      expect(huffduffer.feeds.getFeedUrl('huffduffs', { values: value, format: 'rss' })).toBe(
        expected,
      )
    })

    it('should return undefined for the user feed without a username', () => {
      const value = {}
      const feedUrl = huffduffer.feeds.getFeedUrl('huffduffs', { values: value, format: 'rss' })

      expect(feedUrl).toBeUndefined()
    })

    it.each(feedRelatedCases)(
      'should build the %s related feed of a huffduff',
      (format, expected) => {
        const value = {
          username: 'alice',
          id: '12345',
        }

        expect(huffduffer.feeds.getFeedUrl('related', { values: value, format })).toBe(expected)
      },
    )

    it('should return undefined for the related feed without an id', () => {
      const value = { username: 'alice' }
      const feedUrl = huffduffer.feeds.getFeedUrl('related', { values: value, format: 'rss' })

      expect(feedUrl).toBeUndefined()
    })

    it.each(feedCollectiveCases)(
      'should build the %s collective feed of a user',
      (format, expected) => {
        const value = { username: 'alice' }

        expect(huffduffer.feeds.getFeedUrl('collective', { values: value, format })).toBe(expected)
      },
    )

    it('should return undefined for the collective feed without a username', () => {
      const value = {}
      const feedUrl = huffduffer.feeds.getFeedUrl('collective', { values: value, format: 'rss' })

      expect(feedUrl).toBeUndefined()
    })

    it('should return undefined for the related feed of an id that is not digits', () => {
      const value = {
        username: 'alice',
        id: 'latest',
      }
      const feedUrl = huffduffer.feeds.getFeedUrl('related', { values: value, format: 'rss' })

      expect(feedUrl).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the JSON related feed of a huffduff with its hint', () => {
      const value = {
        username: 'alice',
        id: '12345',
      }
      const expected: FeedEntry = {
        uri: 'https://huffduffer.com/alice/12345/related/json',
        hint: { key: 'huffduffer:related', format: 'json' },
      }

      expect(huffduffer.feeds.getFeedEntry('related', { values: value, format: 'json' })).toEqual(
        expected,
      )
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = huffduffer.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [huffduffer])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = huffduffer.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [huffduffer])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [huffduffer])).toBeUndefined()
    })

    it('should return undefined for a related feed of an id that is not digits', () => {
      const value = 'http://www.huffduffer.com/alice/latest/related/rss'

      expect(getMainFeedUrl(value, [huffduffer])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [huffduffer])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = huffduffer.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(huffduffer.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://huffduffer.com/alice/12345/Related'
      const page = huffduffer.pages.readUrl(value)

      expect(page?.key).toBe('related')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = huffduffer.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
