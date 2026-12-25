import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedHint, FeedSpellings } from '../../types.js'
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

const pageHosts: Array<string> = ['odysee.com', 'lbry.tv', 'open.lbry.com']

describe('odysee', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(odysee, [value, expected], false)
    })

    it('should return undefined for a channel page', () => {
      const value = 'https://odysee.com/@alice.example:5'

      expect(odysee.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path without a claim ID', () => {
      const value = 'https://odysee.com/$/rss/@alice.example'

      expect(odysee.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path without the @ of a channel', () => {
      const value = 'https://odysee.com/$/rss/alice:5'

      expect(odysee.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/$/rss/@alice.example:5'

      expect(odysee.getFeedHint(value)).toBeUndefined()
    })

    it('should return the hint of a claim ID in uppercase hex', () => {
      const value = 'https://odysee.com/$/rss/@alice:3F'
      const expected: FeedHint = { key: 'odysee:videos' }

      expect(odysee.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a claim ID that is not hex', () => {
      const value = 'https://odysee.com/$/rss/@alice:3g'

      expect(odysee.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a claim ID that is not hex in its own path segment', () => {
      const value = 'https://odysee.com/$/rss/@alice/3g'

      expect(odysee.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a second colon after the channel name', () => {
      const value = 'https://odysee.com/$/rss/@alice:5:6'

      expect(odysee.getFeedHint(value)).toBeUndefined()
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

      expect(odysee.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for a channel page', () => {
      const value = 'https://www.odysee.com/@alice.example:5'

      expect(odysee.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a claim ID that is not hex', () => {
      const value = 'https://www.odysee.com/$/rss/@alice/3g'

      expect(odysee.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a second colon after the channel name', () => {
      const value = 'https://www.odysee.com/$/rss/@alice:5:6'

      expect(odysee.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(odysee, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the videos feed of a channel with its claim ID', () => {
      const value = odysee.getFeedUrl('videos', { values: { name: 'alice', claimId: 'f' } })
      const expected = 'https://odysee.com/$/rss/@alice:f'

      expect(value).toBe(expected)
    })

    it('should return undefined for a claim ID that is not hex', () => {
      const value = odysee.getFeedUrl('videos', { values: { name: 'alice', claimId: '3g' } })

      expect(value).toBeUndefined()
    })

    it('should return undefined for a colon in a channel name', () => {
      const value = odysee.getFeedUrl('videos', { values: { name: 'alice:5', claimId: '6' } })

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
      const pageFeeds = odysee.forSite(value)

      expect(pageFeeds?.getFeedSpellings('videos', { values: params })).toEqual(expected)
    })

    it('should list the spelling with the claim ID as its own path segment', () => {
      const value = odysee.getFeedSpellings('videos', {
        values: { name: 'alice', claimId: 'f' },
      })
      const expected: FeedSpellings = {
        uri: ['https://odysee.com/$/rss/@alice:f', 'https://odysee.com/$/rss/@alice/f'],
        hint: { key: 'odysee:videos' },
      }

      expect(value).toEqual(expected)
    })
  })
})
