import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase } from '../../platforms/cases.js'
import { expectFeedHint } from '../../platforms/cases.js'
import { ausha } from './ausha.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://feed.ausha.co/abc123', { key: 'ausha:podcast' }],
  ['http://feed.ausha.co/abc123', { key: 'ausha:podcast' }],
]

const feedLeftAloneUrls = ['https://feed.ausha.co/abc123/']

describe('ausha', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(ausha, [value, expected], false)
    })

    it('should return undefined for the feed host root', () => {
      const value = 'https://feed.ausha.co/'

      expect(ausha.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a podcast feed', () => {
      const value = 'https://feed.ausha.co/abc123/episodes'

      expect(ausha.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a show page', () => {
      const value = 'https://podcast.ausha.co/example-show'

      expect(ausha.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed id under another host', () => {
      const value = 'https://feed.example.com/abc123'

      expect(ausha.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a podcast', () => {
      const value = { feedId: 'abc123' }
      const expected = 'https://feed.ausha.co/abc123'

      expect(ausha.getFeedUrl('podcast', { values: value })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(ausha.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should write a podcast feed over http as its main URL', () => {
      const value = 'http://feed.ausha.co/abc123'
      const expected = 'http://feed.ausha.co/abc123'

      expect(ausha.getMainFeedUrl(value)).toBe(expected)
    })

    it('should return undefined for a podcast feed with a trailing slash', () => {
      const value = 'https://feed.ausha.co/abc123/'

      expect(ausha.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a show page', () => {
      const value = 'https://podcast.ausha.co/example-show'

      expect(ausha.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
