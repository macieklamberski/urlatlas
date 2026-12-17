import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectSchemeRead } from './cases.js'
import { podbean } from './podbean.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://feed.podbean.com/carolcast/feed.xml', { key: 'podbean:podcast' }],
  ['http://feed.podbean.com/bobdoors/feed.xml', { key: 'podbean:podcast' }],
  ['https://s3.amazonaws.com/feed.podbean.com/erinnotes/feed.xml', { key: 'podbean:podcast' }],
  ['https://dave1show.podbean.com/feed.xml', { key: 'podbean:podcast' }],
  ['http://dave1show.podbean.com/feed.xml', { key: 'podbean:podcast' }],
  ['http://detroitwae.podbean.com/feed/', { key: 'podbean:podcast' }],
  ['https://detroitwae.podbean.com/feed', { key: 'podbean:podcast' }],
  ['https://weddedtohenry.podbean.com/last1/feed.xml', { key: 'podbean:podcast' }],
  ['https://feedsrc.podbean.com/smiles8796/feed.xml', { key: 'podbean:podcast' }],
  ['https://feed.podbean.com/alice/last1/feed.xml', { key: 'podbean:latest' }],
  ['http://feed.podbean.com/alice/last1/feed.xml', { key: 'podbean:latest' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://feed.podbean.com/bobdoors/feed.xml', 'http://feed.podbean.com/bobdoors/feed.xml'],
  [
    'https://s3.amazonaws.com/feed.podbean.com/erinnotes/feed.xml',
    'https://feed.podbean.com/erinnotes/feed.xml',
  ],
  ['http://feed.podbean.com/alice/last1/feed.xml', 'http://feed.podbean.com/alice/last1/feed.xml'],
  ['http://alice.podbean.com/feed.xml', 'http://feed.podbean.com/alice/feed.xml'],
  ['http://detroitwae.podbean.com/feed/', 'http://feed.podbean.com/detroitwae/feed.xml'],
  [
    'https://weddedtohenry.podbean.com/last1/feed.xml',
    'https://feed.podbean.com/weddedtohenry/feed.xml',
  ],
  [
    'https://feedsrc.podbean.com/smiles8796/feed.xml',
    'https://feed.podbean.com/smiles8796/feed.xml',
  ],
]

const pageCases: Array<PageCase> = [
  ['https://example.podbean.com/', 'podcast', { show: 'example' }],
  ['https://alice.podbean.com', 'podcast', { show: 'alice' }],
  ['http://alice.podbean.com/e/some-episode', 'podcast', { show: 'alice' }],
  ['https://feed.podbean.com/myshow/feed.xml', 'feedHost', {}],
  ['https://feed.podbean.com', 'feedHost', {}],
  ['https://feedsrc.podbean.com/smiles8796/feed.xml', 'feedHost', {}],
]

const refusedPageValues: Array<string> = [
  'https://www.example.podbean.com/',
  'https://podbean.com/',
  'https://www.podbean.com/',
  'https://blog.example.podbean.com/',
  'https://example.com/',
  'not-a-url',
]

describe('podbean', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(podbean, [value, expected], false)
    })

    it('should return undefined for a show page', () => {
      const value = 'https://carolcast.podbean.com/'

      expect(podbean.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a show path on the feed host without the feed file', () => {
      const value = 'https://feed.podbean.com/carolcast/'

      expect(podbean.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed cut to another count of episodes', () => {
      const value = 'https://feed.podbean.com/alice/last2/feed.xml'

      expect(podbean.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path below a show on a show subdomain', () => {
      const value = 'https://dave1show.podbean.com/carolcast/feed.xml'

      expect(podbean.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path in another S3 bucket', () => {
      const value = 'https://s3.amazonaws.com/other-bucket/erinnotes/feed.xml'

      expect(podbean.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the www host', () => {
      const value = 'https://www.podbean.com/feed.xml'

      expect(podbean.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex domain', () => {
      const value = 'https://podbean.com/feed.xml'

      expect(podbean.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a nested subdomain', () => {
      const value = 'https://blog.example.podbean.com/feed.xml'

      expect(podbean.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/carolcast/feed.xml'

      expect(podbean.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the podcast feed of a show', () => {
      const value = { show: 'alice' }
      const expected = 'https://feed.podbean.com/alice/feed.xml'

      expect(podbean.feeds.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should build the latest episode feed of a show', () => {
      const value = { show: 'alice' }
      const expected = 'https://feed.podbean.com/alice/last1/feed.xml'

      expect(podbean.feeds.getFeedUrl('latest', { values: value })).toBe(expected)
    })

    it('should build the podcast feed on the feed host from a show page', () => {
      const value = 'https://alice.podbean.com/e/some-episode'
      const params = { show: 'alice' }
      const expected = 'https://feed.podbean.com/alice/feed.xml'
      const pageFeeds = podbean.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('podcast', { values: params })).toBe(expected)
    })

    it('should return undefined for the podcast feed without a show', () => {
      const value = {}

      expect(podbean.feeds.getFeedUrl('podcast', { values: value })).toBeUndefined()
    })

    it('should return undefined for the latest episode feed without a show', () => {
      const value = {}

      expect(podbean.feeds.getFeedUrl('latest', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the podcast feed on its feed hosts, its S3 bucket and its own host', () => {
      const value = { show: 'alice' }
      const expected: FeedSpellings = {
        uri: [
          'https://feed.podbean.com/alice/feed.xml',
          'https://s3.amazonaws.com/feed.podbean.com/alice/feed.xml',
          'https://feedsrc.podbean.com/alice/feed.xml',
          'https://alice.podbean.com/feed.xml',
          'https://alice.podbean.com/feed/',
          'https://alice.podbean.com/feed',
          'https://alice.podbean.com/last1/feed.xml',
        ],
        hint: { key: 'podbean:podcast' },
      }

      expect(podbean.feeds.getFeedSpellings('podcast', { values: value })).toEqual(expected)
    })

    it('should include the old feed paths of the show subdomain', () => {
      const value = 'https://alice.podbean.com/e/some-episode'
      const params = { show: 'alice' }
      const expected: FeedSpellings = {
        uri: [
          'https://feed.podbean.com/alice/feed.xml',
          'https://s3.amazonaws.com/feed.podbean.com/alice/feed.xml',
          'https://feedsrc.podbean.com/alice/feed.xml',
          'https://alice.podbean.com/feed.xml',
          'https://alice.podbean.com/feed/',
          'https://alice.podbean.com/feed',
          'https://alice.podbean.com/last1/feed.xml',
        ],
        hint: { key: 'podbean:podcast' },
      }
      const pageFeeds = podbean.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('podcast', { values: params })).toEqual(expected)
    })

    it('should return the old feed path of the show subdomain without a show', () => {
      const value = 'https://alice.podbean.com/e/some-episode'
      const params = {}
      const expected: FeedEntry = {
        uri: 'https://alice.podbean.com/feed.xml',
        hint: { key: 'podbean:podcast' },
      }
      const pageFeeds = podbean.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('podcast', { values: params })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(podbean, [value, expected], false)
    })

    it('should keep a podcast feed already on its main URL', () => {
      const value = 'https://feed.podbean.com/carolcast/feed.xml'

      expect(getMainFeedUrl(value, [podbean])).toBe(value)
    })

    it('should keep a latest episode feed already on its main URL', () => {
      const value = 'https://feed.podbean.com/alice/last1/feed.xml'

      expect(getMainFeedUrl(value, [podbean])).toBe(value)
    })

    it('should return undefined for a feed path in another S3 bucket', () => {
      const value = 'https://s3.amazonaws.com/other-bucket/erinnotes/feed.xml'

      expect(getMainFeedUrl(value, [podbean])).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'http://example.com/carolcast/feed.xml'

      expect(getMainFeedUrl(value, [podbean])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(podbean.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(podbean.pages.readUrl(value)).toBeUndefined()
    })
  })
})
