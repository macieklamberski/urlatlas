import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase } from '../../platforms/cases.js'
import { expectFeedHint } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
import { transistor } from './transistor.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://feeds.transistor.fm/bob-podcast', { key: 'transistor:podcast' }],
  ['https://feeds.transistor.fm/alice.show', { key: 'transistor:podcast' }],
  ['http://feeds.transistor.fm/bob-podcast', { key: 'transistor:podcast' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://feeds.transistor.fm/bob-podcast/', { key: 'transistor:podcast' }],
]

describe('transistor', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(transistor, [value, expected], false)
    })

    it('should return undefined for a show page', () => {
      const value = 'https://bob-podcast.transistor.fm/'

      expect(transistor.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed host root', () => {
      const value = 'https://feeds.transistor.fm/'

      expect(transistor.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a nested path on the feed host', () => {
      const value = 'https://feeds.transistor.fm/bob-podcast/episodes'

      expect(transistor.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex', () => {
      const value = 'https://transistor.fm/bob-podcast'

      expect(transistor.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/bob-podcast'

      expect(transistor.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(transistor, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the podcast feed of a slug', () => {
      const value = { slug: 'bob-podcast' }
      const expected = 'https://feeds.transistor.fm/bob-podcast'

      expect(transistor.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should keep a dot in a slug', () => {
      const value = { slug: 'alice.show' }
      const expected = 'https://feeds.transistor.fm/alice.show'

      expect(transistor.getFeedUrl('podcast', { values: value })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the podcast feed of a slug with its hint', () => {
      const value = { slug: 'bob-podcast' }
      const expected: FeedEntry = {
        uri: 'https://feeds.transistor.fm/bob-podcast',
        hint: { key: 'transistor:podcast' },
      }

      expect(transistor.getFeedEntry('podcast', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should keep the scheme of a podcast feed over http', () => {
      const value = 'http://feeds.transistor.fm/bob-podcast'
      const expected = 'http://feeds.transistor.fm/bob-podcast'

      expect(transistor.getMainFeedUrl(value)).toBe(expected)
    })

    it('should return undefined for a show page', () => {
      const value = 'http://bob-podcast.transistor.fm/'

      expect(transistor.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
