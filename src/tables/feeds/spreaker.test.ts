import { describe, expect, it } from 'bun:test'
import type { FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { spreaker } from './spreaker.js'

const feedClaimUrls = [
  'https://www.spreaker.com/show/12345/episodes/feed',
  'http://www.spreaker.com/show/12345/episodes/feed',
  'https://www.spreaker.com/show/12345/episodes/feed/items/3',
  'https://www.spreaker.com/user/7251878/episodes/feed',
  'https://www.spreaker.com/show/12345/episodes/feed?key=abc123',
]

const edgeFeedClaimUrls = [
  'https://spreaker.com/show/12345/episodes/feed',
  'http://spreaker.com/user/9560906/episodes/feed',
  'https://spreaker.com/show/12345/episodes/feed/items/1',
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'http://www.spreaker.com/show/12345/episodes/feed',
    'http://www.spreaker.com/show/12345/episodes/feed',
  ],
  [
    'http://www.spreaker.com/user/8960064/episodes/feed',
    'http://www.spreaker.com/user/8960064/episodes/feed',
  ],
  [
    'https://www.spreaker.com/show/12345/episodes/feed?key=abc123',
    'https://www.spreaker.com/show/12345/episodes/feed',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://spreaker.com/show/12345/episodes/feed',
    'https://www.spreaker.com/show/12345/episodes/feed',
  ],
  [
    'https://spreaker.com/show/12345/episodes/feed/items/1',
    'https://www.spreaker.com/show/12345/episodes/feed/items/1',
  ],
  [
    'http://spreaker.com/user/9560906/episodes/feed',
    'http://www.spreaker.com/user/9560906/episodes/feed',
  ],
]

const feedLeftAloneUrls = [
  'https://www.spreaker.com/show/12345/episodes',
  'https://example.com/show/12345/episodes/feed',
  'https://www.spreaker.com/user/7251878/episodes/feed/',
]

const builtFeedUrls = ['https://www.spreaker.com/show/1433865/episodes/feed/items/3']

describe('spreaker', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimUrls)('should return the podcast hint of %s', (value) => {
      expectFeedHint(spreaker, [value, { key: 'spreaker:podcast' }], false)
    })

    it('should return undefined for a show page', () => {
      const value = 'https://www.spreaker.com/show/12345/episodes'

      expect(spreaker.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a podcast page', () => {
      const value = 'https://www.spreaker.com/podcast/my-show--12345'

      expect(spreaker.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the items path without a count', () => {
      const value = 'https://www.spreaker.com/show/12345/episodes/feed/items'

      expect(spreaker.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/show/12345/episodes/feed'

      expect(spreaker.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a word in place of the show id', () => {
      const value = 'https://www.spreaker.com/show/my-show/episodes/feed'

      expect(spreaker.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimUrls)('should return the podcast hint of %s', (value) => {
        expectFeedHint(spreaker, [value, { key: 'spreaker:podcast' }], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(builtFeedUrls)('should build %s back from its values', (value) => {
      const feed = spreaker.readUrl(value)
      const built = feed && spreaker.getFeedUrl(feed.key, { values: feed.values })

      expect(built).toBe(value)
    })

    it('should build the podcast feed of a show', () => {
      const value = { showId: '12345' }
      const expected = 'https://www.spreaker.com/show/12345/episodes/feed'

      expect(spreaker.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should return undefined for the podcast feed of a word in place of the show id', () => {
      const value = { showId: 'my-show' }

      expect(spreaker.getFeedUrl('podcast', { values: value })).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(spreaker, [value, expected], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(spreaker.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a word in place of the show id on the apex host', () => {
      const value = 'https://spreaker.com/show/my-show/episodes/feed'

      expect(spreaker.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(spreaker, [value, expected], true)
      })
    })
  })
})
