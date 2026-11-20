import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { producthunt } from './producthunt.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://www.producthunt.com/feed', { key: 'producthunt:products' }],
  ['https://producthunt.com/feed', { key: 'producthunt:products' }],
  ['http://www.producthunt.com/feed', { key: 'producthunt:products' }],
  ['http://producthunt.com/feed', { key: 'producthunt:products' }],
  ['https://www.producthunt.com/feed/', { key: 'producthunt:products' }],
  ['https://www.producthunt.com/feed?cache=12345', { key: 'producthunt:products' }],
  ['https://www.producthunt.com/feed?category=example', { key: 'producthunt:category' }],
  ['http://producthunt.com/feed?category=example', { key: 'producthunt:category' }],
]

const pageValues: Array<string> = [
  'https://www.producthunt.com/',
  'https://www.producthunt.com/products/example',
  'https://www.producthunt.com/topics/example',
  'https://www.producthunt.com/products/example/feed',
]

const mainUrlCases: Array<[string, string]> = [
  ['https://producthunt.com/feed', 'https://www.producthunt.com/feed'],
  ['http://www.producthunt.com/feed', 'https://www.producthunt.com/feed'],
  ['http://producthunt.com/feed', 'https://www.producthunt.com/feed'],
  [
    'http://producthunt.com/feed?category=example',
    'https://www.producthunt.com/feed?category=example',
  ],
]

describe('producthunt', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(producthunt.feeds.getFeedHint(value)).toEqual(expected)
    })

    it.each(pageValues)('should return undefined for the page %s', (value) => {
      expect(producthunt.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on another subdomain', () => {
      const value = 'https://api.producthunt.com/feed'

      expect(producthunt.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on another host', () => {
      const value = 'https://example.com/feed'

      expect(producthunt.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the products feed', () => {
      const expected = 'https://www.producthunt.com/feed'

      expect(producthunt.feeds.getFeedUrl('products')).toBe(expected)
    })

    it('should build the feed of a category', () => {
      const value = { category: 'developer-tools' }
      const expected = 'https://www.producthunt.com/feed?category=developer-tools'

      expect(producthunt.feeds.getFeedUrl('category', value)).toBe(expected)
    })

    it('should encode a space and an ampersand in a category', () => {
      const value = { category: 'tech & tools' }
      const expected = 'https://www.producthunt.com/feed?category=tech%20%26%20tools'

      expect(producthunt.feeds.getFeedUrl('category', value)).toBe(expected)
    })

    it('should return undefined for the category feed without a category', () => {
      const value = {}

      expect(producthunt.feeds.getFeedUrl('category', value)).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the products feed with its hint', () => {
      const expected: FeedEntry = {
        uri: 'https://www.producthunt.com/feed',
        hint: { key: 'producthunt:products' },
      }

      expect(producthunt.feeds.getFeedEntry('products')).toEqual(expected)
    })

    it('should return the feed of a category with its hint', () => {
      const value = { category: 'developer-tools' }
      const expected: FeedEntry = {
        uri: 'https://www.producthunt.com/feed?category=developer-tools',
        hint: { key: 'producthunt:category' },
      }

      expect(producthunt.feeds.getFeedEntry('category', value)).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(mainUrlCases)('should write %s as its main URL', (value, expected) => {
      expect(getMainFeedUrl(value, [producthunt])).toBe(expected)
    })

    it('should return undefined for the products feed already on its main URL', () => {
      const value = 'https://www.producthunt.com/feed'

      expect(getMainFeedUrl(value, [producthunt])).toBeUndefined()
    })

    it('should return undefined for a category feed already on its main URL', () => {
      const value = 'https://www.producthunt.com/feed?category=example'

      expect(getMainFeedUrl(value, [producthunt])).toBeUndefined()
    })

    it('should return undefined for the products feed with a trailing slash', () => {
      const value = 'https://producthunt.com/feed/'

      expect(getMainFeedUrl(value, [producthunt])).toBeUndefined()
    })

    it('should return undefined for a feed on another host', () => {
      const value = 'http://example.com/feed'

      expect(getMainFeedUrl(value, [producthunt])).toBeUndefined()
    })
  })
})
