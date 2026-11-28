import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase } from './cases.js'
import { omeka } from './omeka.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.omeka.net/items/browse?output=rss2', { key: 'omeka:items', format: 'rss' }],
  ['https://alice.omeka.net/items/browse?output=atom', { key: 'omeka:items', format: 'atom' }],
  [
    'https://alice.omeka.net/items/browse?output=atom&page=2',
    { key: 'omeka:items', format: 'atom' },
  ],
  [
    'https://alice.omeka.net/items/browse?output=rss2&sort_field=Dublin+Core%2CTitle',
    { key: 'omeka:items', format: 'rss' },
  ],
  ['https://alice.omeka.net/items?output=rss2', { key: 'omeka:items', format: 'rss' }],
  ['https://alice.omeka.net/items?output=atom', { key: 'omeka:items', format: 'atom' }],
  [
    'https://alice.omeka.net/items?output=atom&sort_dir=a&sort_field=added',
    { key: 'omeka:items', format: 'atom' },
  ],
  ['http://alice.omeka.net/?output=rss2', { key: 'omeka:items', format: 'rss' }],
  [
    'https://alice.omeka.net/?output=atom&sort_dir=a&sort_field=added',
    { key: 'omeka:items', format: 'atom' },
  ],
  ['https://alice.omeka.net/items/browse/2?output=rss2', { key: 'omeka:items', format: 'rss' }],
  ['https://alice.omeka.net/items/browse/2?output=atom', { key: 'omeka:items', format: 'atom' }],
  [
    'https://alice.omeka.net/items/browse/tag/maps?output=rss2',
    { key: 'omeka:filtered-items', format: 'rss' },
  ],
  [
    'https://alice.omeka.net/items/browse/tag/Hyde+Park?output=atom',
    { key: 'omeka:filtered-items', format: 'atom' },
  ],
  ['https://alice.omeka.net/items/show/123?output=atom', { key: 'omeka:item', format: 'atom' }],
  [
    'https://alice.omeka.net/exhibits/show/maps/item/123?output=atom',
    { key: 'omeka:item', format: 'atom' },
  ],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://alice.omeka.net/items?output=rss2', 'https://alice.omeka.net/items/browse?output=rss2'],
  ['https://alice.omeka.net/items?output=atom', 'https://alice.omeka.net/items/browse?output=atom'],
  [
    'https://alice.omeka.net/items?output=atom&sort_dir=a&sort_field=added',
    'https://alice.omeka.net/items/browse?output=atom&sort_dir=a&sort_field=added',
  ],
  ['https://alice.omeka.net/?output=rss2', 'https://alice.omeka.net/items/browse?output=rss2'],
  ['https://alice.omeka.net/?output=atom', 'https://alice.omeka.net/items/browse?output=atom'],
  [
    'https://alice.omeka.net/exhibits/show/maps/item/123?output=atom',
    'https://alice.omeka.net/items/show/123?output=atom',
  ],
]

describe('omeka', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expect(omeka.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for an item page', () => {
      const value = 'https://alice.omeka.net/items/show/123'

      expect(omeka.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a browse page', () => {
      const value = 'https://alice.omeka.net/items/browse'

      expect(omeka.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a browse page with a filter', () => {
      const value = 'https://alice.omeka.net/items/browse?tags=maps'

      expect(omeka.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an item feed as RSS', () => {
      const value = 'https://alice.omeka.net/items/show/123?output=rss2'

      expect(omeka.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an output that is no feed', () => {
      const value = 'https://alice.omeka.net/items/browse?output=json'

      expect(omeka.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the browse of collections', () => {
      const value = 'https://alice.omeka.net/collections/browse?output=atom'

      expect(omeka.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed below a folder on omeka.net', () => {
      const value = 'https://alice.omeka.net/archive/items/browse?output=atom'

      expect(omeka.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://omeka.net/items/browse?output=atom'

      expect(omeka.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value = 'https://www.omeka.net/items/browse?output=atom'

      expect(omeka.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://maps.alice.omeka.net/items/browse?output=atom'

      expect(omeka.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://example.com/items/browse?output=atom'

      expect(omeka.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an item feed on a custom domain', () => {
      const value = 'https://example.com/items/show/123?output=atom'

      expect(omeka.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an item id that is not digits', () => {
      const value = 'https://alice.omeka.net/items/show/maps?output=atom'

      expect(omeka.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an item id that is not digits inside an exhibit', () => {
      const value = 'https://alice.omeka.net/exhibits/show/maps/item/letter?output=atom'

      expect(omeka.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS items feed of a site on a custom domain', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/items/browse?output=rss2'

      expect(omeka.feeds.getFeedUrl('items', value, 'rss')).toBe(expected)
    })

    it('should build the Atom items feed of a site on a custom domain', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/items/browse?output=atom'

      expect(omeka.feeds.getFeedUrl('items', value, 'atom')).toBe(expected)
    })

    it('should build the items feed of a site installed in a folder', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['archive'],
      }
      const expected = 'https://example.com/archive/items/browse?output=rss2'

      expect(omeka.feeds.getFeedUrl('items', value, 'rss')).toBe(expected)
    })

    it('should build the items feed of the site a page is on', () => {
      const value = 'https://alice.omeka.net/items/show/123'
      const expected = 'https://alice.omeka.net/items/browse?output=rss2'
      const pageFeeds = omeka.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('items', {}, 'rss')).toBe(expected)
    })

    it('should build the RSS feed of a tag', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        tag: 'maps',
      }
      const expected = 'https://example.com/items/browse/tag/maps?output=rss2'

      expect(omeka.feeds.getFeedUrl('filtered-items', value, 'rss')).toBe(expected)
    })

    it('should build the Atom feed of a tag', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        tag: 'maps',
      }
      const expected = 'https://example.com/items/browse/tag/maps?output=atom'

      expect(omeka.feeds.getFeedUrl('filtered-items', value, 'atom')).toBe(expected)
    })

    it('should encode a space in a tag', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        tag: 'Hyde Park',
      }
      const expected = 'https://example.com/items/browse/tag/Hyde%20Park?output=atom'

      expect(omeka.feeds.getFeedUrl('filtered-items', value, 'atom')).toBe(expected)
    })

    it('should build the feed of an item', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        id: '123',
      }
      const expected = 'https://example.com/items/show/123?output=atom'

      expect(omeka.feeds.getFeedUrl('item', value, 'atom')).toBe(expected)
    })

    it('should return undefined for the items feed without a host', () => {
      const value = {}

      expect(omeka.feeds.getFeedUrl('items', value, 'rss')).toBeUndefined()
    })

    it('should return undefined for the filtered items feed without a tag', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }

      expect(omeka.feeds.getFeedUrl('filtered-items', value, 'atom')).toBeUndefined()
    })

    it('should return undefined for an item id that is not digits', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        id: 'maps',
      }

      expect(omeka.feeds.getFeedUrl('item', value, 'atom')).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the RSS items feed on the browse, the short route and the root', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected: FeedEntry = {
        uri: [
          'https://example.com/items/browse?output=rss2',
          'https://example.com/items?output=rss2',
          'https://example.com/?output=rss2',
        ],
        hint: { key: 'omeka:items', format: 'rss' },
      }

      expect(omeka.feeds.getFeedSpellings('items', value, 'rss')).toEqual(expected)
    })

    it('should return the Atom items feed on the browse, the short route and the root', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected: FeedEntry = {
        uri: [
          'https://example.com/items/browse?output=atom',
          'https://example.com/items?output=atom',
          'https://example.com/?output=atom',
        ],
        hint: { key: 'omeka:items', format: 'atom' },
      }

      expect(omeka.feeds.getFeedSpellings('items', value, 'atom')).toEqual(expected)
    })

    it('should return the feed of an item on its own page and inside an exhibit', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        id: '123',
        exhibit: 'maps',
      }
      const expected: FeedEntry = {
        uri: [
          'https://example.com/items/show/123?output=atom',
          'https://example.com/exhibits/show/maps/item/123?output=atom',
        ],
        hint: { key: 'omeka:item', format: 'atom' },
      }

      expect(omeka.feeds.getFeedSpellings('item', value, 'atom')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expect(getMainFeedUrl(value, [omeka])).toBe(expected)
    })

    it('should return undefined for the items feed already on its main URL', () => {
      const value = 'https://alice.omeka.net/items/browse?output=rss2'

      expect(getMainFeedUrl(value, [omeka])).toBeUndefined()
    })

    it('should return undefined for a page of the items feed', () => {
      const value = 'https://alice.omeka.net/items/browse/2?output=atom'

      expect(getMainFeedUrl(value, [omeka])).toBeUndefined()
    })

    it('should return undefined for a tag feed', () => {
      const value = 'https://alice.omeka.net/items/browse/tag/maps?output=rss2'

      expect(getMainFeedUrl(value, [omeka])).toBeUndefined()
    })

    it('should return undefined for an item feed already on its main URL', () => {
      const value = 'https://alice.omeka.net/items/show/123?output=atom'

      expect(getMainFeedUrl(value, [omeka])).toBeUndefined()
    })

    it('should return undefined for a short route feed on a custom domain', () => {
      const value = 'https://example.com/items?output=rss2'

      expect(getMainFeedUrl(value, [omeka])).toBeUndefined()
    })

    it('should return undefined for an item id that is not digits inside an exhibit', () => {
      const value = 'https://alice.omeka.net/exhibits/show/maps/item/letter?output=atom'

      expect(getMainFeedUrl(value, [omeka])).toBeUndefined()
    })
  })
})
