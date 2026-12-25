import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { librivox } from './librivox.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://librivox.org/rss/12345', { key: 'librivox:audiobook' }],
  ['http://librivox.org/rss/12345', { key: 'librivox:audiobook' }],
  ['https://librivox.org/rss/latest_releases', { key: 'librivox:latest' }],
  ['http://librivox.org/rss/latest_releases', { key: 'librivox:latest' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://librivox.org/rss/12345/', { key: 'librivox:audiobook' }],
  ['https://librivox.org/rss/latest_releases/', { key: 'librivox:latest' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://librivox.org/rss/12345', 'http://librivox.org/rss/12345'],
  ['http://librivox.org/rss/latest_releases', 'http://librivox.org/rss/latest_releases'],
]

describe('librivox', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(librivox, [value, expected], false)
    })

    it('should return undefined for an audiobook page', () => {
      const value = 'https://librivox.org/example-by-alice/'

      expect(librivox.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the rss path without an audiobook id', () => {
      const value = 'https://librivox.org/rss'

      expect(librivox.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a file in place of the audiobook id', () => {
      const value = 'https://librivox.org/rss/robots.txt'

      expect(librivox.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below an audiobook feed', () => {
      const value = 'https://librivox.org/rss/12345/extra'

      expect(librivox.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an audiobook feed path on another host', () => {
      const value = 'https://example.com/rss/12345'

      expect(librivox.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a URL that does not parse', () => {
      const value = 'not a url'

      expect(librivox.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(librivox, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the new releases feed', () => {
      const expected = 'https://librivox.org/rss/latest_releases'

      expect(librivox.getFeedUrl('latest')).toBe(expected)
    })

    it('should build the feed of an audiobook', () => {
      const value = { audiobookId: '12345' }
      const expected = 'https://librivox.org/rss/12345'

      expect(librivox.getFeedUrl('audiobook', { values: value })).toBe(expected)
    })

    it('should return undefined for the audiobook feed of a file in place of the id', () => {
      const value = { audiobookId: 'robots.txt' }

      expect(librivox.getFeedUrl('audiobook', { values: value })).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(librivox, [value, expected], false)
    })

    it('should keep the new releases feed already on its main URL', () => {
      const value = 'https://librivox.org/rss/latest_releases'

      expect(librivox.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for a file in place of the audiobook id', () => {
      const value = 'http://librivox.org/rss/robots.txt'

      expect(librivox.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should write an audiobook feed with a trailing slash as its main URL', () => {
      const value = 'https://librivox.org/rss/12345/'
      const expected = 'https://librivox.org/rss/12345'

      expect(librivox.getMainFeedUrl(value)).toBe(expected)
    })

    it('should return undefined for an audiobook feed path on another host', () => {
      const value = 'http://example.com/rss/12345'

      expect(librivox.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
