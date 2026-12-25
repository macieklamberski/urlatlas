import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry, FeedHint, FeedSpellings } from '../../types.js'
import { plurk } from './plurk.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.plurk.com/alice.xml', { key: 'plurk:plurks' }],
  ['https://www.plurk.com/user/alice.xml', { key: 'plurk:plurks' }],
  ['http://www.plurk.com/alice.xml', { key: 'plurk:plurks' }],
  ['https://www.plurk.com/p/abc123.xml', { key: 'plurk:responses' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://plurk.com/alice.xml', { key: 'plurk:plurks' }],
  ['https://plurk.com/p/abc123.xml', { key: 'plurk:responses' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.plurk.com/user/alice.xml', 'https://www.plurk.com/alice.xml'],
  ['http://www.plurk.com/alice.xml', 'http://www.plurk.com/alice.xml'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://plurk.com/user/alice.xml', 'https://www.plurk.com/alice.xml'],
  ['https://plurk.com/alice.xml', 'https://www.plurk.com/alice.xml'],
  ['https://plurk.com/p/abc123.xml', 'https://www.plurk.com/p/abc123.xml'],
  ['http://plurk.com/p/abc123.xml', 'http://www.plurk.com/p/abc123.xml'],
]

describe('plurk', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(plurk, [value, expected], false)
    })

    it('should return undefined for a user page', () => {
      const value = 'https://www.plurk.com/alice'

      expect(plurk.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a post page', () => {
      const value = 'https://www.plurk.com/p/abc123'

      expect(plurk.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed file below a folder that names no feed', () => {
      const value = 'https://www.plurk.com/t/topic.xml'

      expect(plurk.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a user under /user/', () => {
      const value = 'https://www.plurk.com/user/alice/extra.xml'

      expect(plurk.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/alice.xml'

      expect(plurk.getFeedHint(value)).toBeUndefined()
    })

    it('should return the plurks hint for a plurks feed of a user named as the post route', () => {
      const value = 'https://www.plurk.com/p.xml'
      const expected: FeedHint = { key: 'plurk:plurks' }

      expect(plurk.getFeedHint(value)).toEqual(expected)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(plurk, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the plurks feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://www.plurk.com/alice.xml'

      expect(plurk.getFeedUrl('plurks', { values: value })).toBe(expected)
    })

    it('should build the responses feed of a post', () => {
      const value = { postId: 'abc123' }
      const expected = 'https://www.plurk.com/p/abc123.xml'

      expect(plurk.getFeedUrl('responses', { values: value })).toBe(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the plurks feed at the root and under /user/', () => {
      const value = { username: 'alice' }
      const expected: FeedSpellings = {
        uri: ['https://www.plurk.com/alice.xml', 'https://www.plurk.com/user/alice.xml'],
        hint: { key: 'plurk:plurks' },
      }

      expect(plurk.getFeedSpellings('plurks', { values: value })).toEqual(expected)
    })

    it('should return the responses feed in its one spelling', () => {
      const value = { postId: 'abc123' }
      const expected: FeedEntry = {
        uri: 'https://www.plurk.com/p/abc123.xml',
        hint: { key: 'plurk:responses' },
      }

      expect(plurk.getFeedSpellings('responses', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(plurk, [value, expected], false)
    })

    it('should return undefined for another host', () => {
      const value = 'http://example.com/user/alice.xml'

      expect(plurk.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(plurk, [value, expected], true)
      })
    })
  })
})
