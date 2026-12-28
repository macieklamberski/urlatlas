import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry, FeedHint, FeedSpellings } from '../../types.js'
import { omeka } from './omeka.js'

const feedClaimCases: Array<FeedClaimCase> = [
  [
    'https://alice.omeka.net/items/browse?collection=10&output=rss2',
    { key: 'omeka:filtered-items', format: 'rss' },
  ],
  [
    'https://alice.omeka.net/items?search=maps&page=2&output=atom',
    { key: 'omeka:filtered-items', format: 'atom' },
  ],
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
    'https://alice.omeka.net/items/browse?sort_dir=a&sort_field=added&output=atom',
  ],
  [
    'https://alice.omeka.net/items/browse?output=rss2&search=old+maps&tags=art%2Cdesign',
    'https://alice.omeka.net/items/browse?search=old+maps&tags=art%2Cdesign&output=rss2',
  ],
  [
    'https://alice.omeka.net/items/browse?search=old+maps&tags=art%2Cdesign&output=rss2',
    'https://alice.omeka.net/items/browse?search=old+maps&tags=art%2Cdesign&output=rss2',
  ],
  ['https://alice.omeka.net/?output=rss2', 'https://alice.omeka.net/items/browse?output=rss2'],
  ['https://alice.omeka.net/?output=atom', 'https://alice.omeka.net/items/browse?output=atom'],
  [
    'https://alice.omeka.net/exhibits/show/maps/item/123?output=atom',
    'https://alice.omeka.net/items/show/123?output=atom',
  ],
]

const builtFeedUrls = [
  'https://alice.omeka.net/items/browse/2?output=rss2',
  'https://alice.omeka.net/items/browse/2?output=atom',
]

describe('omeka', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(omeka, [value, expected], false)
    })

    it('should return the hint of a filtered items feed on any host', () => {
      const value = 'https://archive.example.org/items/browse?tags=maps&output=rss2'
      const options = { isAnyHost: true }
      const expected: FeedHint = { key: 'omeka:filtered-items', format: 'rss' }

      expect(omeka.getFeedHint(value, options)).toEqual(expected)
    })

    it('should return undefined for an item page', () => {
      const value = 'https://alice.omeka.net/items/show/123'

      expect(omeka.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a browse page', () => {
      const value = 'https://alice.omeka.net/items/browse'

      expect(omeka.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a browse page with a filter', () => {
      const value = 'https://alice.omeka.net/items/browse?tags=maps'

      expect(omeka.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an item feed as RSS', () => {
      const value = 'https://alice.omeka.net/items/show/123?output=rss2'

      expect(omeka.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an output that is no feed', () => {
      const value = 'https://alice.omeka.net/items/browse?output=json'

      expect(omeka.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the browse of collections', () => {
      const value = 'https://alice.omeka.net/collections/browse?output=atom'

      expect(omeka.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed below a folder on omeka.net', () => {
      const value = 'https://alice.omeka.net/archive/items/browse?output=atom'

      expect(omeka.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://omeka.net/items/browse?output=atom'

      expect(omeka.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value = 'https://www.omeka.net/items/browse?output=atom'

      expect(omeka.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://maps.alice.omeka.net/items/browse?output=atom'

      expect(omeka.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://example.com/items/browse?output=atom'

      expect(omeka.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an item feed on a custom domain', () => {
      const value = 'https://example.com/items/show/123?output=atom'

      expect(omeka.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an item id that is not digits', () => {
      const value = 'https://alice.omeka.net/items/show/maps?output=atom'

      expect(omeka.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an item id that is not digits inside an exhibit', () => {
      const value = 'https://alice.omeka.net/exhibits/show/maps/item/letter?output=atom'

      expect(omeka.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('readUrl', () => {
    const options = { isAnyHost: true }

    it('should read a filtered browse feed on a custom domain as the filtered items feed', () => {
      const value = 'https://example.edu/items/browse?collection=10&output=rss2'
      const key = omeka.readUrl(value, options)?.key

      expect(key).toBe('filtered-items')
    })

    it('should read a filtered feed on the short route below a folder as the filtered items feed', () => {
      const value = 'https://example.edu/archive/items?output=atom&tags=maps'
      const key = omeka.readUrl(value, options)?.key

      expect(key).toBe('filtered-items')
    })

    it('should read a sorted browse feed on a custom domain as the items feed', () => {
      const value = 'https://example.edu/items/browse?output=rss2&sort_field=added&sort_dir=d'
      const key = omeka.readUrl(value, options)?.key

      expect(key).toBe('items')
    })

    it('should read a paged browse feed on a custom domain as the items feed', () => {
      const value = 'https://example.edu/items/browse?output=atom&page=2'
      const key = omeka.readUrl(value, options)?.key

      expect(key).toBe('items')
    })

    it('should read a filtered browse feed on omeka.net as the filtered items feed', () => {
      const value = 'https://alice.omeka.net/items/browse?collection=10&output=rss2'
      const key = omeka.readUrl(value)?.key

      expect(key).toBe('filtered-items')
    })

    it('should return undefined for a filtered browse feed on a custom domain without any host', () => {
      const value = 'https://example.edu/items/browse?collection=10&output=rss2'

      expect(omeka.readUrl(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it.each(builtFeedUrls)('should build %s back from its values', (value) => {
      const feed = omeka.readUrl(value)
      const built =
        feed &&
        omeka.getFeedUrl(feed.key, {
          values: feed.values,
          format: feed.row.format,
        })

      expect(built).toBe(value)
    })

    it('should build the RSS items feed of a site on a custom domain', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/items/browse?output=rss2'

      expect(omeka.getFeedUrl('items', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom items feed of a site on a custom domain', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/items/browse?output=atom'

      expect(omeka.getFeedUrl('items', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the items feed of a site installed in a folder', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['archive'],
      }
      const expected = 'https://example.com/archive/items/browse?output=rss2'

      expect(omeka.getFeedUrl('items', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the items feed of a browse page with its query', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['archive'],
        query: { collection: '3', sort_field: 'added' },
      }
      const expected =
        'https://example.com/archive/items/browse?collection=3&sort_field=added&output=atom'

      expect(omeka.getFeedUrl('items', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the items feed of a filtered browse page as Omeka prints it', () => {
      const value = {
        scheme: 'https',
        host: 'cb51-16.omeka.fas.harvard.edu',
        query: { search: 'old maps', tags: 'art,design' },
      }
      const expected =
        'https://cb51-16.omeka.fas.harvard.edu/items/browse?search=old+maps&tags=art%2Cdesign&output=rss2'

      expect(omeka.getFeedUrl('items', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the items feed of a filtered browse page in the order of its query', () => {
      const value = {
        scheme: 'https',
        host: 'omeka.test.extinctionrebellion.uk',
        query: { tags: 'art,design', search: 'old maps' },
      }
      const expected =
        'https://omeka.test.extinctionrebellion.uk/items/browse?tags=art%2Cdesign&search=old+maps&output=atom'

      expect(omeka.getFeedUrl('items', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the items feed of a filtered browse page from its raw query', () => {
      const value = {
        scheme: 'https',
        host: 'cb51-16.omeka.fas.harvard.edu',
        query: { search: 'old maps', tags: 'art,design' },
      }
      const rawValue = {
        query: {
          search: 'old+maps',
          tags: 'art%2Cdesign',
        },
      }
      const options = {
        values: value,
        rawValues: rawValue,
        format: 'rss' as const,
      }
      const expected =
        'https://cb51-16.omeka.fas.harvard.edu/items/browse?search=old+maps&tags=art%2Cdesign&output=rss2'

      expect(omeka.getFeedUrl('items', options)).toBe(expected)
    })

    it('should encode a plus a browse query value holds', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        query: { search: 'a+b' },
      }
      const expected = 'https://example.com/items/browse?search=a%2Bb&output=rss2'

      expect(omeka.getFeedUrl('items', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should escape an asterisk a browse query value holds', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        query: { search: 'map*' },
      }
      const expected = 'https://example.com/items/browse?search=map%2A&output=rss2'

      expect(omeka.getFeedUrl('items', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the items feed of the site a page is on', () => {
      const value = 'https://alice.omeka.net/items/show/123'
      const expected = 'https://alice.omeka.net/items/browse?output=rss2'
      const pageFeeds = omeka.forSite(value)

      expect(pageFeeds?.getFeedUrl('items', { format: 'rss' })).toBe(expected)
    })

    it('should build the RSS feed of a tag', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        tag: 'maps',
      }
      const expected = 'https://example.com/items/browse/tag/maps?output=rss2'

      expect(omeka.getFeedUrl('filtered-items', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom feed of a tag', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        tag: 'maps',
      }
      const expected = 'https://example.com/items/browse/tag/maps?output=atom'

      expect(omeka.getFeedUrl('filtered-items', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the filtered items feed of a browse query', () => {
      const value = {
        scheme: 'https',
        host: 'alice.omeka.net',
        query: { tags: 'art,design', search: 'old maps' },
      }
      const expected: FeedEntry = {
        uri: 'https://alice.omeka.net/items/browse?tags=art%2Cdesign&search=old+maps&output=rss2',
        hint: { key: 'omeka:filtered-items', format: 'rss' },
      }

      expect(omeka.getFeedEntry('filtered-items', { values: value, format: 'rss' })).toEqual(
        expected,
      )
    })

    it('should build the filtered items feed of a browse page', () => {
      const pageFeeds = omeka.forSite('https://alice.omeka.net/items/browse?collection=10')
      const value = { query: { collection: '10' } }
      const expected = 'https://alice.omeka.net/items/browse?collection=10&output=atom'

      expect(pageFeeds?.getFeedUrl('filtered-items', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })

    it('should build no filtered items feed for a query that only sorts or pages', () => {
      const value = {
        scheme: 'https',
        host: 'alice.omeka.net',
        query: { sort_field: 'Dublin Core,Title', page: '2' },
      }

      const feedUrl = omeka.getFeedUrl('filtered-items', { values: value, format: 'rss' })

      expect(feedUrl).toBeUndefined()
    })

    it('should build no filtered items feed with no tag or query', () => {
      const value = {
        scheme: 'https',
        host: 'alice.omeka.net',
      }

      const feedUrl = omeka.getFeedUrl('filtered-items', { values: value, format: 'rss' })

      expect(feedUrl).toBeUndefined()
    })

    it('should build no filtered items feed on a browse page that only sorts', () => {
      const pageFeeds = omeka.forSite('https://example.org/archive/items/browse')
      const value = {
        base: ['archive'],
        query: { sort_field: 'added' },
      }
      const feedUrl = pageFeeds?.getFeedUrl('filtered-items', { values: value, format: 'rss' })

      expect(feedUrl).toBeUndefined()
    })

    it('should build the feed of an item', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        id: '123',
      }
      const expected = 'https://example.com/items/show/123?output=atom'

      expect(omeka.getFeedUrl('item', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should return undefined for the filtered items feed without a tag', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const feedUrl = omeka.getFeedUrl('filtered-items', { values: value, format: 'atom' })

      expect(feedUrl).toBeUndefined()
    })

    it('should return undefined for an item id that is not digits', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        id: 'maps',
      }

      expect(omeka.getFeedUrl('item', { values: value, format: 'atom' })).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the RSS items feed on the browse, the short route and the root', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected: FeedSpellings = {
        uri: [
          'https://example.com/items/browse?output=rss2',
          'https://example.com/items?output=rss2',
          'https://example.com/?output=rss2',
        ],
        hint: { key: 'omeka:items', format: 'rss' },
      }

      expect(omeka.getFeedSpellings('items', { values: value, format: 'rss' })).toEqual(expected)
    })

    it('should return the Atom items feed on the browse, the short route and the root', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected: FeedSpellings = {
        uri: [
          'https://example.com/items/browse?output=atom',
          'https://example.com/items?output=atom',
          'https://example.com/?output=atom',
        ],
        hint: { key: 'omeka:items', format: 'atom' },
      }

      expect(omeka.getFeedSpellings('items', { values: value, format: 'atom' })).toEqual(expected)
    })

    it('should return the feed of an item on its own page and inside an exhibit', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        id: '123',
        exhibit: 'maps',
      }
      const expected: FeedSpellings = {
        uri: [
          'https://example.com/items/show/123?output=atom',
          'https://example.com/exhibits/show/maps/item/123?output=atom',
        ],
        hint: { key: 'omeka:item', format: 'atom' },
      }

      expect(omeka.getFeedSpellings('item', { values: value, format: 'atom' })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(omeka, [value, expected], false)
    })

    it('should keep the items feed already on its main URL', () => {
      const value = 'https://alice.omeka.net/items/browse?output=rss2'

      expect(omeka.getMainFeedUrl(value)).toBe(value)
    })

    it('should keep a page of the items feed', () => {
      const value = 'https://alice.omeka.net/items/browse/2?output=atom'

      expect(omeka.getMainFeedUrl(value)).toBe(value)
    })

    it('should keep a tag feed', () => {
      const value = 'https://alice.omeka.net/items/browse/tag/maps?output=rss2'

      expect(omeka.getMainFeedUrl(value)).toBe(value)
    })

    it('should keep an item feed already on its main URL', () => {
      const value = 'https://alice.omeka.net/items/show/123?output=atom'

      expect(omeka.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for a short route feed on a custom domain', () => {
      const value = 'https://example.com/items?output=rss2'

      expect(omeka.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for an item id that is not digits inside an exhibit', () => {
      const value = 'https://alice.omeka.net/exhibits/show/maps/item/letter?output=atom'

      expect(omeka.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
