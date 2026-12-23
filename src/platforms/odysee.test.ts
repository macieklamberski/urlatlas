import { describe, expect, it } from 'bun:test'
import type { FeedHint, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { EmbedMainUrlCase, FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectMainUrl, expectSchemeRead } from './cases.js'
import { odysee } from './odysee.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://odysee.com/$/rss/@alice:5', { key: 'odysee:videos' }],
  [
    'https://odysee.com/$/rss/@BobExample:0a1b2c3d4e5f60718293a4b5c6d7e8f901234567',
    { key: 'odysee:videos' },
  ],
  ['https://odysee.com/$/rss/@alice.example:5', { key: 'odysee:videos' }],
  ['https://odysee.com/$/rss/@CarolAsociaci%C3%B3n:6', { key: 'odysee:videos' }],
  ['http://odysee.com/$/rss/@alice.example:5', { key: 'odysee:videos' }],
  [
    'https://odysee.com/$/rss/@alice/3fda836a92faaceedfe398225fb9b2ee2ed1f01a',
    { key: 'odysee:videos' },
  ],
  ['https://lbry.tv/$/rss/@alice:5', { key: 'odysee:videos' }],
  ['https://lbry.tv/$/rss/@alice/5', { key: 'odysee:videos' }],
  ['https://open.lbry.com/$/rss/@alice:5', { key: 'odysee:videos' }],
  ['https://open.lbry.com/$/rss/@alice/5', { key: 'odysee:videos' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.odysee.com/$/rss/@alice.example:5', { key: 'odysee:videos' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://odysee.com/$/rss/@alice/3fda836a92faaceedfe398225fb9b2ee2ed1f01a',
    'https://odysee.com/$/rss/@alice:3fda836a92faaceedfe398225fb9b2ee2ed1f01a',
  ],
  ['http://odysee.com/$/rss/@alice.example:5', 'http://odysee.com/$/rss/@alice.example:5'],
  ['https://lbry.tv/$/rss/@alice:5', 'https://odysee.com/$/rss/@alice:5'],
  ['https://lbry.tv/$/rss/@alice/5', 'https://odysee.com/$/rss/@alice:5'],
  ['https://open.lbry.com/$/rss/@alice:5', 'https://odysee.com/$/rss/@alice:5'],
  ['https://open.lbry.com/$/rss/@alice/5', 'https://odysee.com/$/rss/@alice:5'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.odysee.com/$/rss/@alice/3f', 'https://odysee.com/$/rss/@alice:3f'],
  ['https://www.odysee.com/$/rss/@alice.example:5', 'https://odysee.com/$/rss/@alice.example:5'],
]

const pageCases: Array<PageCase> = [
  ['https://odysee.com/@alice:f', 'channel', { name: 'alice', claimId: 'f' }],
  ['https://odysee.com/@alice', 'channel', { name: 'alice' }],
  ['https://odysee.com/@lbry:3f/some-video:abc', 'channel', { name: 'lbry', claimId: '3f' }],
  ['https://odysee.com/@Alice:F', 'channel', { name: 'Alice', claimId: 'F' }],
  ['https://odysee.com/@%C3%A9lise', 'channel', { name: 'élise' }],
  ['https://odysee.com/@%C3%A9lise:3f', 'channel', { name: 'élise', claimId: '3f' }],
  ['https://odysee.com/@news%23daily:3f', 'channel', { name: 'news#daily', claimId: '3f' }],
  ['https://odysee.com/%40bob%3A0', 'channel', { name: 'bob', claimId: '0' }],
  ['https://odysee.com/@%E0%A4%A', 'channel', { name: '%E0%A4%A' }],
  [
    'https://odysee.com/@lbry:3fda836a92faaceedfe398225fb9b2ee2ed1f01a',
    'channel',
    { name: 'lbry', claimId: '3fda836a92faaceedfe398225fb9b2ee2ed1f01a' },
  ],
  ['https://lbry.tv/@alice:f', 'channel', { host: 'lbry.tv', name: 'alice', claimId: 'f' }],
  ['https://lbry.tv/@alice', 'channel', { host: 'lbry.tv', name: 'alice' }],
  [
    'https://open.lbry.com/@alice:f',
    'channel',
    { host: 'open.lbry.com', name: 'alice', claimId: 'f' },
  ],
  ['https://open.lbry.com/@alice', 'channel', { host: 'open.lbry.com', name: 'alice' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.odysee.com/@lbry:3f', 'channel', { name: 'lbry', claimId: '3f' }],
]

const refusedPageValues: Array<string> = [
  'https://odysee.com/@lbry:3g',
  'https://odysee.com/$/discover',
  'https://odysee.com/hello-world:a',
  'https://odysee.com/',
  'https://example.com/@alice:f',
  'https://example.com',
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://lbry.tv/@alice:f', 'https://odysee.com/@alice:f'],
  ['https://open.lbry.com/@alice', 'https://odysee.com/@alice'],
]

const pageHosts: Array<string> = ['odysee.com', 'lbry.tv', 'open.lbry.com']

describe('odysee', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(odysee, [value, expected], false)
    })

    it('should return undefined for a channel page', () => {
      const value = 'https://odysee.com/@alice.example:5'

      expect(odysee.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path without a claim ID', () => {
      const value = 'https://odysee.com/$/rss/@alice.example'

      expect(odysee.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path without the @ of a channel', () => {
      const value = 'https://odysee.com/$/rss/alice:5'

      expect(odysee.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/$/rss/@alice.example:5'

      expect(odysee.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return the hint of a claim ID in uppercase hex', () => {
      const value = 'https://odysee.com/$/rss/@alice:3F'
      const expected: FeedHint = { key: 'odysee:videos' }

      expect(odysee.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a claim ID that is not hex', () => {
      const value = 'https://odysee.com/$/rss/@alice:3g'

      expect(odysee.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a claim ID that is not hex in its own path segment', () => {
      const value = 'https://odysee.com/$/rss/@alice/3g'

      expect(odysee.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a second colon after the channel name', () => {
      const value = 'https://odysee.com/$/rss/@alice:5:6'

      expect(odysee.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(odysee, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(odysee, [value, expected], false)
    })

    it('should keep a feed already on odysee.com with a colon claim ID', () => {
      const value = 'https://odysee.com/$/rss/@alice.example:5'

      expect(getMainFeedUrl(value, [odysee])).toBe(value)
    })

    it('should return undefined for a channel page', () => {
      const value = 'https://www.odysee.com/@alice.example:5'

      expect(getMainFeedUrl(value, [odysee])).toBeUndefined()
    })

    it('should return undefined for a claim ID that is not hex', () => {
      const value = 'https://www.odysee.com/$/rss/@alice/3g'

      expect(getMainFeedUrl(value, [odysee])).toBeUndefined()
    })

    it('should return undefined for a second colon after the channel name', () => {
      const value = 'https://www.odysee.com/$/rss/@alice:5:6'

      expect(getMainFeedUrl(value, [odysee])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(odysee, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the videos feed of a channel with its claim ID', () => {
      const value = odysee.feeds.getFeedUrl('videos', { values: { name: 'alice', claimId: 'f' } })
      const expected = 'https://odysee.com/$/rss/@alice:f'

      expect(value).toBe(expected)
    })

    it('should return undefined for a claim ID that is not hex', () => {
      const value = odysee.feeds.getFeedUrl('videos', { values: { name: 'alice', claimId: '3g' } })

      expect(value).toBeUndefined()
    })

    it('should return undefined for a colon in a channel name', () => {
      const value = odysee.feeds.getFeedUrl('videos', { values: { name: 'alice:5', claimId: '6' } })

      expect(value).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it.each(pageHosts)('should list the odysee.com spellings alone on a page of %s', (host) => {
      const value = `https://${host}/@alice:f`
      const params = {
        name: 'alice',
        claimId: 'f',
      }
      const expected: FeedSpellings = {
        uri: ['https://odysee.com/$/rss/@alice:f', 'https://odysee.com/$/rss/@alice/f'],
        hint: { key: 'odysee:videos' },
      }
      const pageFeeds = odysee.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('videos', { values: params })).toEqual(expected)
    })

    it('should list the spelling with the claim ID as its own path segment', () => {
      const value = odysee.feeds.getFeedSpellings('videos', {
        values: { name: 'alice', claimId: 'f' },
      })
      const expected: FeedSpellings = {
        uri: ['https://odysee.com/$/rss/@alice:f', 'https://odysee.com/$/rss/@alice/f'],
        hint: { key: 'odysee:videos' },
      }

      expect(value).toEqual(expected)
    })
  })

  describe('pages', () => {
    it.each(pageMainUrlCases)('should write %s as the page %s', (value, expected) => {
      expectMainUrl(odysee.pages, [value, expected], false)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(odysee.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(odysee.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectSchemeRead(odysee.pages, [value, key, params], true)
      })
    })
  })
})
