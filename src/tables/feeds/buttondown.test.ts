import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedSpellings } from '../../types.js'
import { buttondown } from './buttondown.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://buttondown.com/alice/rss', { key: 'buttondown:newsletter' }],
  ['http://buttondown.com/alice/rss', { key: 'buttondown:newsletter' }],
  ['https://buttondown.email/alice/rss', { key: 'buttondown:newsletter' }],
  ['http://buttondown.email/alice/rss', { key: 'buttondown:newsletter' }],
  ['https://buttondown.com/alice.example/rss', { key: 'buttondown:newsletter' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.buttondown.com/alice/rss', { key: 'buttondown:newsletter' }],
  ['http://www.buttondown.com/alice/rss', { key: 'buttondown:newsletter' }],
  ['https://www.buttondown.email/alice/rss', { key: 'buttondown:newsletter' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://buttondown.com/alice/rss', 'http://buttondown.com/alice/rss'],
  ['https://buttondown.email/alice/rss', 'https://buttondown.com/alice/rss'],
  ['http://buttondown.email/alice/rss', 'http://buttondown.com/alice/rss'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.buttondown.com/alice/rss', 'https://buttondown.com/alice/rss'],
  ['http://www.buttondown.com/alice/rss', 'http://buttondown.com/alice/rss'],
  ['https://www.buttondown.email/alice/rss', 'https://buttondown.com/alice/rss'],
]

describe('buttondown', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(buttondown, [value, expected], false)
    })

    it('should return undefined for a newsletter page', () => {
      const value = 'https://buttondown.com/alice'

      expect(buttondown.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path below the archive', () => {
      const value = 'https://buttondown.com/alice/archive/rss'

      expect(buttondown.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path without a username', () => {
      const value = 'https://buttondown.com/rss'

      expect(buttondown.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/alice/rss'

      expect(buttondown.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(buttondown, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a newsletter', () => {
      const value = { username: 'alice' }
      const expected = 'https://buttondown.com/alice/rss'

      expect(buttondown.getFeedUrl('newsletter', { values: value })).toBe(expected)
    })

    it('should build the feed of a newsletter with a dotted username', () => {
      const value = { username: 'alice.example' }
      const expected = 'https://buttondown.com/alice.example/rss'

      expect(buttondown.getFeedUrl('newsletter', { values: value })).toBe(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the newsletter feed on buttondown.com and on buttondown.email', () => {
      const value = { username: 'alice' }
      const expected: FeedSpellings = {
        uri: ['https://buttondown.com/alice/rss', 'https://buttondown.email/alice/rss'],
        hint: { key: 'buttondown:newsletter' },
      }

      expect(buttondown.getFeedSpellings('newsletter', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(buttondown, [value, expected], false)
    })

    it('should return undefined for a newsletter page on the legacy host', () => {
      const value = 'https://buttondown.email/alice'

      expect(buttondown.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'http://example.com/alice/rss'

      expect(buttondown.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(buttondown, [value, expected], true)
      })
    })
  })
})
