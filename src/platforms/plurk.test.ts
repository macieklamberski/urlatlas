import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { plurk } from './plurk.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://www.plurk.com/alice.xml', { key: 'plurk:plurks' }],
  ['https://www.plurk.com/user/alice.xml', { key: 'plurk:plurks' }],
  ['https://plurk.com/alice.xml', { key: 'plurk:plurks' }],
  ['http://www.plurk.com/alice.xml', { key: 'plurk:plurks' }],
  ['https://www.plurk.com/p/abc123.xml', { key: 'plurk:responses' }],
  ['https://plurk.com/p/abc123.xml', { key: 'plurk:responses' }],
]

const mainUrlCases: Array<[string, string]> = [
  ['https://www.plurk.com/user/alice.xml', 'https://www.plurk.com/alice.xml'],
  ['https://plurk.com/user/alice.xml', 'https://www.plurk.com/alice.xml'],
  ['https://plurk.com/alice.xml', 'https://www.plurk.com/alice.xml'],
  ['http://www.plurk.com/alice.xml', 'https://www.plurk.com/alice.xml'],
  ['https://plurk.com/p/abc123.xml', 'https://www.plurk.com/p/abc123.xml'],
  ['http://plurk.com/p/abc123.xml', 'https://www.plurk.com/p/abc123.xml'],
]

describe('plurk', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(plurk.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a user page', () => {
      const value = 'https://www.plurk.com/alice'

      expect(plurk.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a post page', () => {
      const value = 'https://www.plurk.com/p/abc123'

      expect(plurk.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed file below a folder that names no feed', () => {
      const value = 'https://www.plurk.com/t/topic.xml'

      expect(plurk.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a user under /user/', () => {
      const value = 'https://www.plurk.com/user/alice/extra.xml'

      expect(plurk.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/alice.xml'

      expect(plurk.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path of the post route', () => {
      const value = 'https://www.plurk.com/p.xml'

      expect(plurk.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the plurks feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://www.plurk.com/alice.xml'

      expect(plurk.feeds.getFeedUrl('plurks', value)).toBe(expected)
    })

    it('should build the responses feed of a post', () => {
      const value = { postId: 'abc123' }
      const expected = 'https://www.plurk.com/p/abc123.xml'

      expect(plurk.feeds.getFeedUrl('responses', value)).toBe(expected)
    })

    it('should return undefined for the plurks feed without a username', () => {
      const value = {}

      expect(plurk.feeds.getFeedUrl('plurks', value)).toBeUndefined()
    })

    it('should return undefined for the responses feed without a post id', () => {
      const value = {}

      expect(plurk.feeds.getFeedUrl('responses', value)).toBeUndefined()
    })

    it('should return undefined for the plurks feed of the post route', () => {
      const value = { username: 'p' }

      expect(plurk.feeds.getFeedUrl('plurks', value)).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the plurks feed at the root and under /user/', () => {
      const value = { username: 'alice' }
      const expected: FeedEntry = {
        uri: ['https://www.plurk.com/alice.xml', 'https://www.plurk.com/user/alice.xml'],
        hint: { key: 'plurk:plurks' },
      }

      expect(plurk.feeds.getFeedSpellings('plurks', value)).toEqual(expected)
    })

    it('should return the responses feed in its one spelling', () => {
      const value = { postId: 'abc123' }
      const expected: FeedEntry = {
        uri: 'https://www.plurk.com/p/abc123.xml',
        hint: { key: 'plurk:responses' },
      }

      expect(plurk.feeds.getFeedSpellings('responses', value)).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(mainUrlCases)('should write %s as its main URL', (value, expected) => {
      expect(getMainFeedUrl(value, [plurk])).toBe(expected)
    })

    it('should return undefined for a plurks feed already on its main URL', () => {
      const value = 'https://www.plurk.com/alice.xml'

      expect(getMainFeedUrl(value, [plurk])).toBeUndefined()
    })

    it('should return undefined for a responses feed already on its main URL', () => {
      const value = 'https://www.plurk.com/p/abc123.xml'

      expect(getMainFeedUrl(value, [plurk])).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'http://example.com/user/alice.xml'

      expect(getMainFeedUrl(value, [plurk])).toBeUndefined()
    })

    it('should return undefined for a feed path of the post route under /user/', () => {
      const value = 'https://www.plurk.com/user/p.xml'

      expect(getMainFeedUrl(value, [plurk])).toBeUndefined()
    })
  })
})
