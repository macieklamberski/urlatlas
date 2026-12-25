import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
import { producthunt } from './producthunt.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.producthunt.com/feed', { key: 'producthunt:products' }],
  ['http://www.producthunt.com/feed', { key: 'producthunt:products' }],
  ['https://www.producthunt.com/feed?cache=12345', { key: 'producthunt:products' }],
  ['https://www.producthunt.com/feed?category=example', { key: 'producthunt:category' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://producthunt.com/feed', { key: 'producthunt:products' }],
  ['http://producthunt.com/feed', { key: 'producthunt:products' }],
  ['https://www.producthunt.com/feed/', { key: 'producthunt:products' }],
  ['http://producthunt.com/feed?category=example', { key: 'producthunt:category' }],
]

const feedPageValues: Array<string> = [
  'https://www.producthunt.com/',
  'https://www.producthunt.com/products/example',
  'https://www.producthunt.com/topics/example',
  'https://www.producthunt.com/products/example/feed',
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://www.producthunt.com/feed', 'http://www.producthunt.com/feed'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://producthunt.com/feed', 'https://www.producthunt.com/feed'],
  ['http://producthunt.com/feed', 'http://www.producthunt.com/feed'],
  [
    'http://producthunt.com/feed?category=example',
    'http://www.producthunt.com/feed?category=example',
  ],
]

describe('producthunt', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(producthunt, [value, expected], false)
    })

    it.each(feedPageValues)('should return undefined for the page %s', (value) => {
      expect(producthunt.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on another subdomain', () => {
      const value = 'https://api.producthunt.com/feed'

      expect(producthunt.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on another host', () => {
      const value = 'https://example.com/feed'

      expect(producthunt.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(producthunt, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the products feed', () => {
      const expected = 'https://www.producthunt.com/feed'

      expect(producthunt.getFeedUrl('products')).toBe(expected)
    })

    it('should build the feed of a category', () => {
      const value = { category: 'developer-tools' }
      const expected = 'https://www.producthunt.com/feed?category=developer-tools'

      expect(producthunt.getFeedUrl('category', { values: value })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the products feed with its hint', () => {
      const expected: FeedEntry = {
        uri: 'https://www.producthunt.com/feed',
        hint: { key: 'producthunt:products' },
      }

      expect(producthunt.getFeedEntry('products')).toEqual(expected)
    })

    it('should return the feed of a category with its hint', () => {
      const value = { category: 'developer-tools' }
      const expected: FeedEntry = {
        uri: 'https://www.producthunt.com/feed?category=developer-tools',
        hint: { key: 'producthunt:category' },
      }

      expect(producthunt.getFeedEntry('category', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(producthunt, [value, expected], false)
    })

    it('should keep a category feed already on its main URL', () => {
      const value = 'https://www.producthunt.com/feed?category=example'

      expect(producthunt.getMainFeedUrl(value)).toBe(value)
    })

    it('should write the products feed with a trailing slash as its main URL', () => {
      const value = 'https://producthunt.com/feed/'
      const expected = 'https://www.producthunt.com/feed'

      expect(producthunt.getMainFeedUrl(value)).toBe(expected)
    })

    it('should return undefined for a feed on another host', () => {
      const value = 'http://example.com/feed'

      expect(producthunt.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(producthunt, [value, expected], true)
      })
    })
  })
})
