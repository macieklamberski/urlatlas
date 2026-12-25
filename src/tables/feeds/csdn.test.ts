import { describe, expect, it } from 'bun:test'
import type { FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry, FeedSpellings } from '../../types.js'
import { csdn } from './csdn.js'

const feedClaimUrls = [
  'https://rss.csdn.net/alice_dev/rss/map',
  'https://rss.csdn.net/bob_0918/rss/map',
  'https://blog.csdn.net/alice_dev/rss/map',
  'https://blog.csdn.net/alice_dev/rss/list',
  'http://rss.csdn.net/alice_dev/rss/map',
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://blog.csdn.net/alice_dev/rss/map', 'https://rss.csdn.net/alice_dev/rss/map'],
  ['https://blog.csdn.net/alice_dev/rss/list', 'https://rss.csdn.net/alice_dev/rss/map'],
  ['http://blog.csdn.net/alice_dev/rss/list', 'http://rss.csdn.net/alice_dev/rss/map'],
  ['http://rss.csdn.net/alice_dev/rss/map', 'http://rss.csdn.net/alice_dev/rss/map'],
]

describe('csdn', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimUrls)('should return the blog hint for %s', (value) => {
      expectFeedHint(csdn, [value, { key: 'csdn:blog' }], false)
    })

    it('should return undefined for an article page', () => {
      const value = 'https://blog.csdn.net/alice_dev/article/details/12345'

      expect(csdn.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the home page of a blog', () => {
      const value = 'https://blog.csdn.net/alice_dev'

      expect(csdn.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a list path on rss.csdn.net', () => {
      const value = 'https://rss.csdn.net/alice_dev/rss/list'

      expect(csdn.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path that names no blog', () => {
      const value = 'https://rss.csdn.net/rss/map'

      expect(csdn.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on www.csdn.net', () => {
      const value = 'https://www.csdn.net/alice_dev/rss/map'

      expect(csdn.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/alice_dev/rss/map'

      expect(csdn.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the blog feed on rss.csdn.net', () => {
      const value = { username: 'alice_dev' }
      const expected = 'https://rss.csdn.net/alice_dev/rss/map'

      expect(csdn.getFeedUrl('blog', { values: value })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the blog feed with its hint', () => {
      const value = { username: 'alice_dev' }
      const expected: FeedEntry = {
        uri: 'https://rss.csdn.net/alice_dev/rss/map',
        hint: { key: 'csdn:blog' },
      }

      expect(csdn.getFeedEntry('blog', { values: value })).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the feed on rss.csdn.net and its two spellings on blog.csdn.net', () => {
      const value = { username: 'alice_dev' }
      const expected: FeedSpellings = {
        uri: [
          'https://rss.csdn.net/alice_dev/rss/map',
          'https://blog.csdn.net/alice_dev/rss/map',
          'https://blog.csdn.net/alice_dev/rss/list',
        ],
        hint: { key: 'csdn:blog' },
      }

      expect(csdn.getFeedSpellings('blog', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(csdn, [value, expected], false)
    })

    it('should keep a feed already on rss.csdn.net over https', () => {
      const value = 'https://rss.csdn.net/alice_dev/rss/map'

      expect(csdn.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for a list path on rss.csdn.net', () => {
      const value = 'https://rss.csdn.net/alice_dev/rss/list'

      expect(csdn.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
