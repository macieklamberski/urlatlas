import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry, FeedHint, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectRead } from './cases.js'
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

const assetPageCases: Array<PageCase> = [
  [
    'https://example.edu/biblioteca/plugins/ExhibitBuilder/views/public/css/exhibits.css',
    'asset',
    { scheme: 'https', host: 'example.edu', base: ['biblioteca'], plugin: 'ExhibitBuilder' },
  ],
  [
    'https://example.edu/plugins/Geolocation/views/shared/javascripts/map.js',
    'asset',
    { scheme: 'https', host: 'example.edu', plugin: 'Geolocation' },
  ],
  [
    'https://example.edu/archive/application/views/scripts/css/public.css',
    'asset',
    { scheme: 'https', host: 'example.edu', base: ['archive'] },
  ],
  [
    'https://example.edu/application/views/scripts/css/iconfonts.css',
    'asset',
    { scheme: 'https', host: 'example.edu' },
  ],
  [
    'https://example.edu/application/views/scripts/javascripts/globals.js',
    'asset',
    { scheme: 'https', host: 'example.edu' },
  ],
  [
    'https://example.edu/wp-content/plugins/gallery/views/public/style.css',
    'page',
    { scheme: 'https', host: 'example.edu' },
  ],
  [
    'https://example.edu/application/views/scripts/css/layout.css',
    'page',
    { scheme: 'https', host: 'example.edu' },
  ],
]

const rootPageCases: Array<PageCase> = [
  [
    'https://example.edu/archive/items/show/12',
    'item',
    { scheme: 'https', host: 'example.edu', base: ['archive'], id: '12' },
  ],
  [
    'https://example.edu/archive/exhibits/show/maps/item/12',
    'item',
    { scheme: 'https', host: 'example.edu', base: ['archive'], exhibit: 'maps', id: '12' },
  ],
  [
    'https://example.edu/archive/items/browse/tag/Civil%20War',
    'tag',
    { scheme: 'https', host: 'example.edu', base: ['archive'], tag: 'Civil War' },
  ],
  [
    'https://example.edu/archive/items/browse?collection=3&page=2&sort_field=added&output=rss2',
    'browse',
    {
      scheme: 'https',
      host: 'example.edu',
      base: ['archive'],
      page: '2',
      output: 'rss2',
      query: { collection: '3', sort_field: 'added' },
    },
  ],
  [
    'https://example.edu/archive/items?tags=maps',
    'browse',
    { scheme: 'https', host: 'example.edu', base: ['archive'], query: { tags: 'maps' } },
  ],
  [
    'https://example.edu/archive/items/show/latest',
    'page',
    { scheme: 'https', host: 'example.edu', base: ['archive'] },
  ],
  [
    'https://example.edu/archive/about',
    'page',
    { scheme: 'https', host: 'example.edu', base: ['archive'] },
  ],
  [
    'https://example.edu/archive/exhibits/show/maps/item',
    'page',
    { scheme: 'https', host: 'example.edu', base: ['archive'] },
  ],
  [
    'https://example.edu/archive/items/browse?tags=poes%C3%ADa',
    'browse',
    { scheme: 'https', host: 'example.edu', base: ['archive'], query: { tags: 'poesía' } },
  ],
  [
    'https://example.edu/archive/items/browse?tags=maps&submit_search=Search&page=2',
    'browse',
    {
      scheme: 'https',
      host: 'example.edu',
      base: ['archive'],
      page: '2',
      submit_search: 'Search',
      query: { tags: 'maps' },
    },
  ],
  [
    'https://example.edu/archive/collections/browse?tags=1931',
    'page',
    { scheme: 'https', host: 'example.edu', base: ['archive'] },
  ],
  [
    'https://example.edu/archive/items/browse?advanced%5B0%5D%5Belement_id%5D=50&advanced%5B0%5D%5Btype%5D=contains&advanced%5B0%5D%5Bterms%5D=letter&submit_search=Search&page=2',
    'browse',
    {
      scheme: 'https',
      host: 'example.edu',
      base: ['archive'],
      page: '2',
      submit_search: 'Search',
      query: {
        'advanced[0][element_id]': '50',
        'advanced[0][type]': 'contains',
        'advanced[0][terms]': 'letter',
      },
    },
  ],
]

const edgeRootPageCases: Array<PageCase> = [
  [
    'https://example.edu/archive/items/show/12/',
    'item',
    { scheme: 'https', host: 'example.edu', base: ['archive'], id: '12' },
  ],
  [
    'https://example.edu/archive/Items/Browse/',
    'browse',
    { scheme: 'https', host: 'example.edu', base: ['archive'] },
  ],
  [
    'https://example.edu/archive/items/browse?tags=maps&Submit_Search=Search&PAGE=2',
    'browse',
    {
      scheme: 'https',
      host: 'example.edu',
      base: ['archive'],
      page: '2',
      submit_search: 'Search',
      query: { tags: 'maps' },
    },
  ],
]

const refusedRootPageValues: Array<string> = [
  'https://example.edu/other/items/show/12',
  'not-a-url',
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

      expect(omeka.feeds.getFeedHint(value, options)).toEqual(expected)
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

  describe('readUrl', () => {
    const options = { isAnyHost: true }

    it('should read a filtered browse feed on a custom domain as the filtered items feed', () => {
      const value = 'https://example.edu/items/browse?collection=10&output=rss2'
      const key = omeka.feeds.readUrl(value, options)?.key

      expect(key).toBe('filtered-items')
    })

    it('should read a filtered feed on the short route below a folder as the filtered items feed', () => {
      const value = 'https://example.edu/archive/items?output=atom&tags=maps'
      const key = omeka.feeds.readUrl(value, options)?.key

      expect(key).toBe('filtered-items')
    })

    it('should read a sorted browse feed on a custom domain as the items feed', () => {
      const value = 'https://example.edu/items/browse?output=rss2&sort_field=added&sort_dir=d'
      const key = omeka.feeds.readUrl(value, options)?.key

      expect(key).toBe('items')
    })

    it('should read a paged browse feed on a custom domain as the items feed', () => {
      const value = 'https://example.edu/items/browse?output=atom&page=2'
      const key = omeka.feeds.readUrl(value, options)?.key

      expect(key).toBe('items')
    })

    it('should read a filtered browse feed on omeka.net as the filtered items feed', () => {
      const value = 'https://alice.omeka.net/items/browse?collection=10&output=rss2'
      const key = omeka.feeds.readUrl(value)?.key

      expect(key).toBe('filtered-items')
    })

    it('should return undefined for a filtered browse feed on a custom domain without any host', () => {
      const value = 'https://example.edu/items/browse?collection=10&output=rss2'

      expect(omeka.feeds.readUrl(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS items feed of a site on a custom domain', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/items/browse?output=rss2'

      expect(omeka.feeds.getFeedUrl('items', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom items feed of a site on a custom domain', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/items/browse?output=atom'

      expect(omeka.feeds.getFeedUrl('items', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the items feed of a site installed in a folder', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['archive'],
      }
      const expected = 'https://example.com/archive/items/browse?output=rss2'

      expect(omeka.feeds.getFeedUrl('items', { values: value, format: 'rss' })).toBe(expected)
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

      expect(omeka.feeds.getFeedUrl('items', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the items feed of a filtered browse page as Omeka prints it', () => {
      const value = {
        scheme: 'https',
        host: 'cb51-16.omeka.fas.harvard.edu',
        query: { search: 'old maps', tags: 'art,design' },
      }
      const expected =
        'https://cb51-16.omeka.fas.harvard.edu/items/browse?search=old+maps&tags=art%2Cdesign&output=rss2'

      expect(omeka.feeds.getFeedUrl('items', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the items feed of a filtered browse page in the order of its query', () => {
      const value = {
        scheme: 'https',
        host: 'omeka.test.extinctionrebellion.uk',
        query: { tags: 'art,design', search: 'old maps' },
      }
      const expected =
        'https://omeka.test.extinctionrebellion.uk/items/browse?tags=art%2Cdesign&search=old+maps&output=atom'

      expect(omeka.feeds.getFeedUrl('items', { values: value, format: 'atom' })).toBe(expected)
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

      expect(omeka.feeds.getFeedUrl('items', options)).toBe(expected)
    })

    it('should encode a plus a browse query value holds', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        query: { search: 'a+b' },
      }
      const expected = 'https://example.com/items/browse?search=a%2Bb&output=rss2'

      expect(omeka.feeds.getFeedUrl('items', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the items feed of the site a page is on', () => {
      const value = 'https://alice.omeka.net/items/show/123'
      const expected = 'https://alice.omeka.net/items/browse?output=rss2'
      const pageFeeds = omeka.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('items', { format: 'rss' })).toBe(expected)
    })

    it('should build the RSS feed of a tag', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        tag: 'maps',
      }
      const expected = 'https://example.com/items/browse/tag/maps?output=rss2'

      expect(omeka.feeds.getFeedUrl('filtered-items', { values: value, format: 'rss' })).toBe(
        expected,
      )
    })

    it('should build the Atom feed of a tag', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        tag: 'maps',
      }
      const expected = 'https://example.com/items/browse/tag/maps?output=atom'

      expect(omeka.feeds.getFeedUrl('filtered-items', { values: value, format: 'atom' })).toBe(
        expected,
      )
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

      expect(omeka.feeds.getFeedEntry('filtered-items', { values: value, format: 'rss' })).toEqual(
        expected,
      )
    })

    it('should build the filtered items feed of a browse page', () => {
      const pageFeeds = omeka.feeds.forSite('https://alice.omeka.net/items/browse?collection=10')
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

      const feedUrl = omeka.feeds.getFeedUrl('filtered-items', { values: value, format: 'rss' })

      expect(feedUrl).toBeUndefined()
    })

    it('should build no filtered items feed with no tag or query', () => {
      const value = {
        scheme: 'https',
        host: 'alice.omeka.net',
      }

      const feedUrl = omeka.feeds.getFeedUrl('filtered-items', { values: value, format: 'rss' })

      expect(feedUrl).toBeUndefined()
    })

    it('should build no filtered items feed on a browse page that only sorts', () => {
      const pageFeeds = omeka.feeds.forSite('https://example.org/archive/items/browse')
      const value = {
        base: ['archive'],
        query: { sort_field: 'added' },
      }
      const feedUrl = pageFeeds?.getFeedUrl('filtered-items', { values: value, format: 'rss' })

      expect(feedUrl).toBeUndefined()
    })

    it('should keep the spelling of a tag read from its page', () => {
      const page = omeka.pages.readUrl('https://alice.omeka.net/items/browse/tag/Hyde+Park')
      const feedUrl = omeka.feeds.getFeedUrl('filtered-items', {
        values: page?.values,
        rawValues: page?.rawValues,
        format: 'atom',
      })
      const expected = 'https://alice.omeka.net/items/browse/tag/Hyde+Park?output=atom'

      expect(feedUrl).toBe(expected)
    })

    it('should encode a space in a tag', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        tag: 'Hyde Park',
      }
      const expected = 'https://example.com/items/browse/tag/Hyde%20Park?output=atom'

      expect(omeka.feeds.getFeedUrl('filtered-items', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })

    it('should build the feed of an item', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        id: '123',
      }
      const expected = 'https://example.com/items/show/123?output=atom'

      expect(omeka.feeds.getFeedUrl('item', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should return undefined for the items feed without a host', () => {
      const value = {}

      expect(omeka.feeds.getFeedUrl('items', { values: value, format: 'rss' })).toBeUndefined()
    })

    it('should return undefined for the filtered items feed without a tag', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const feedUrl = omeka.feeds.getFeedUrl('filtered-items', { values: value, format: 'atom' })

      expect(feedUrl).toBeUndefined()
    })

    it('should return undefined for an item id that is not digits', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        id: 'maps',
      }

      expect(omeka.feeds.getFeedUrl('item', { values: value, format: 'atom' })).toBeUndefined()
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

      expect(omeka.feeds.getFeedSpellings('items', { values: value, format: 'rss' })).toEqual(
        expected,
      )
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

      expect(omeka.feeds.getFeedSpellings('items', { values: value, format: 'atom' })).toEqual(
        expected,
      )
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

      expect(omeka.feeds.getFeedSpellings('item', { values: value, format: 'atom' })).toEqual(
        expected,
      )
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(omeka, [value, expected], false)
    })

    it('should keep the items feed already on its main URL', () => {
      const value = 'https://alice.omeka.net/items/browse?output=rss2'

      expect(getMainFeedUrl(value, [omeka])).toBe(value)
    })

    it('should keep a page of the items feed', () => {
      const value = 'https://alice.omeka.net/items/browse/2?output=atom'

      expect(getMainFeedUrl(value, [omeka])).toBe(value)
    })

    it('should keep a tag feed', () => {
      const value = 'https://alice.omeka.net/items/browse/tag/maps?output=rss2'

      expect(getMainFeedUrl(value, [omeka])).toBe(value)
    })

    it('should keep an item feed already on its main URL', () => {
      const value = 'https://alice.omeka.net/items/show/123?output=atom'

      expect(getMainFeedUrl(value, [omeka])).toBe(value)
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

  describe('pages', () => {
    it.each(assetPageCases)('should read %s on any host as the %s page', (value, key, params) => {
      expectRead(omeka.pages, [value, key, params], false, { isAnyHost: true })
    })

    it.each(rootPageCases)('should read %s under its root as the %s page', (value, key, params) => {
      expectRead(omeka.pages, [value, key, params], false, { isAnyHost: true, base: '/archive' })
    })

    it.each(refusedRootPageValues)('should return undefined under the root for %s', (value) => {
      const options = {
        isAnyHost: true,
        base: '/archive',
      }

      expect(omeka.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should read an item page of a site on omeka.net', () => {
      const value = 'https://alice.omeka.net/items/show/3'
      const page: UrlMatch<string, UrlRow> | undefined = omeka.pages.readUrl(value)
      const expected = {
        scheme: 'https',
        host: 'alice.omeka.net',
        id: '3',
      }

      expect(page?.values).toEqual(expected)
    })

    describe('edge spellings', () => {
      it.each(edgeRootPageCases)(
        'should read %s under its root as the %s page',
        (value, key, params) => {
          expectRead(omeka.pages, [value, key, params], true, { isAnyHost: true, base: '/archive' })
        },
      )
    })
  })
})
