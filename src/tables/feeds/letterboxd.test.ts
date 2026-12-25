import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry, FeedSpellings } from '../../types.js'
import { letterboxd } from './letterboxd.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://letterboxd.com/alice/rss/', { key: 'letterboxd:diary' }],
  ['http://letterboxd.com/alice/rss/', { key: 'letterboxd:diary' }],
  ['https://embed.letterboxd.com/alice/rss/', { key: 'letterboxd:diary' }],
  ['https://letterboxd.com/journal/rss/', { key: 'letterboxd:journal' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://embed.letterboxd.com/alice/rss/', 'https://letterboxd.com/alice/rss/'],
  ['http://embed.letterboxd.com/alice/rss/', 'http://letterboxd.com/alice/rss/'],
  ['http://letterboxd.com/alice/rss/', 'http://letterboxd.com/alice/rss/'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.letterboxd.com/alice/rss/', 'https://letterboxd.com/alice/rss/'],
  ['http://www.letterboxd.com/journal/rss/', 'http://letterboxd.com/journal/rss/'],
]

const feedLeftAloneUrls = [
  'https://www.letterboxd.com/alice/rss',
  'http://www.letterboxd.com/journal/rss',
]

describe('letterboxd', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(letterboxd, [value, expected], false)
    })

    it('should return undefined for a member page', () => {
      const value = 'https://letterboxd.com/alice/'

      expect(letterboxd.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a films page of a member', () => {
      const value = 'https://letterboxd.com/alice/films/'

      expect(letterboxd.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a member feed on another host', () => {
      const value = 'https://example.com/alice/rss/'

      expect(letterboxd.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a file name in place of the member', () => {
      const value = 'https://letterboxd.com/robots.txt/rss/'

      expect(letterboxd.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the journal feed', () => {
      const expected = 'https://letterboxd.com/journal/rss/'

      expect(letterboxd.getFeedUrl('journal')).toBe(expected)
    })

    it('should build the diary feed of a member', () => {
      const value = { username: 'alice' }
      const expected = 'https://letterboxd.com/alice/rss/'

      expect(letterboxd.getFeedUrl('diary', { values: value })).toBe(expected)
    })

    it('should return undefined for the diary feed of a file name in place of the member', () => {
      const value = { username: 'robots.txt' }

      expect(letterboxd.getFeedUrl('diary', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the diary feed on letterboxd.com and on embed.letterboxd.com', () => {
      const value = { username: 'alice' }
      const expected: FeedSpellings = {
        uri: ['https://letterboxd.com/alice/rss/', 'https://embed.letterboxd.com/alice/rss/'],
        hint: { key: 'letterboxd:diary' },
      }

      expect(letterboxd.getFeedSpellings('diary', { values: value })).toEqual(expected)
    })

    it('should return the journal feed in its one spelling', () => {
      const expected: FeedEntry = {
        uri: 'https://letterboxd.com/journal/rss/',
        hint: { key: 'letterboxd:journal' },
      }

      expect(letterboxd.getFeedSpellings('journal')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(letterboxd.getMainFeedUrl(value)).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(letterboxd, [value, expected], false)
    })

    it('should return undefined for a diary feed without the trailing slash', () => {
      const value = 'https://embed.letterboxd.com/alice/rss'

      expect(letterboxd.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a member feed on another host', () => {
      const value = 'http://example.com/alice/rss/'

      expect(letterboxd.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a file name in place of the member on the www host', () => {
      const value = 'https://www.letterboxd.com/robots.txt/rss/'

      expect(letterboxd.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(letterboxd, [value, expected], true)
      })
    })
  })
})
