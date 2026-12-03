import { describe, expect, it } from 'bun:test'
import type { FaviconEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type {
  FeedClaimCase,
  FeedMainUrlCase,
  PageCase,
  PlayerCase,
  PlayerMainUrlCase,
} from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectMainUrl, expectRead } from './cases.js'
import { observable } from './observable.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://api.observablehq.com/documents/public.rss', { key: 'observable:recent' }],
  ['https://api.observablehq.com/documents/trending.rss', { key: 'observable:trending' }],
  [
    'https://api.observablehq.com/collection/@acme/visualization.rss',
    { key: 'observable:collection' },
  ],
  ['https://api.observablehq.com/documents/@alice.rss', { key: 'observable:notebooks' }],
  ['http://api.observablehq.com/documents/@alice.rss', { key: 'observable:notebooks' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'http://api.observablehq.com/documents/public.rss',
    'https://api.observablehq.com/documents/public.rss',
  ],
  [
    'http://api.observablehq.com/documents/@alice.rss',
    'https://api.observablehq.com/documents/@alice.rss',
  ],
]

const pageCases: Array<PageCase> = [
  ['https://observablehq.com/@alice', 'user', { owner: 'alice' }],
  ['https://observablehq.com/@alice/some-notebook', 'user', { owner: 'alice' }],
  [
    'https://observablehq.com/@observablehq/collection/visualization',
    'collection',
    { owner: 'observablehq', collection: 'visualization' },
  ],
  [
    'https://observablehq.com/@observablehq/-/collection/working-with-data',
    'collection',
    { owner: 'observablehq', collection: 'working-with-data' },
  ],
  ['https://observablehq.com/recent', 'recent', {}],
  ['https://observablehq.com/public?sort=publish_time', 'recent', {}],
  ['https://observablehq.com/trending', 'trending', {}],
  ['https://observablehq.com/public', 'trending', {}],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.observablehq.com/@alice', 'user', { owner: 'alice' }],
  [
    'https://observablehq.com/@observablehq/Collection/visualization',
    'collection',
    { owner: 'observablehq', collection: 'visualization' },
  ],
  ['https://observablehq.com/public?sort=Publish_Time', 'recent', {}],
  ['https://observablehq.com/public/', 'trending', {}],
  ['https://observablehq.com/recent/', 'recent', {}],
  ['https://observablehq.com/trending/', 'trending', {}],
  ['https://observablehq.com/Public', 'trending', {}],
  ['https://observablehq.com/Trending', 'trending', {}],
]

const refusedPageValues: Array<string> = [
  'https://observablehq.com/about',
  'https://observablehq.com/',
  'https://example.com/@alice',
  'https://example.com',
  'not-a-url',
]

const playerCases: Array<PlayerCase> = [
  [
    'https://observablehq.com/embed/@d3/sortable-bar-chart?cell=chart',
    'notebook',
    { owner: 'd3', notebook: 'sortable-bar-chart', cell: 'chart' },
  ],
  [
    'https://observablehq.com/embed/@jakecoppinger/25t-1151-tfnsw-cbd-pedestrian-times-review-2017-11-24?cells=data1',
    'notebook',
    {
      owner: 'jakecoppinger',
      notebook: '25t-1151-tfnsw-cbd-pedestrian-times-review-2017-11-24',
      cells: 'data1',
    },
  ],
  [
    'https://observablehq.com/embed/@neocartocnrs/borders@406?cells=viewof%20val,map',
    'notebook',
    { owner: 'neocartocnrs', notebook: 'borders', version: '406', cells: 'viewof val,map' },
  ],
  [
    'https://observablehq.com/embed/@duckdb-projects/public-cloud-provider-ip-ranges@latest?cells=Overall',
    'notebook',
    {
      owner: 'duckdb-projects',
      notebook: 'public-cloud-provider-ip-ranges',
      version: 'latest',
      cells: 'Overall',
    },
  ],
  [
    'https://observablehq.com/embed/9ef3034e9ee8b8c1?cells=chart',
    'notebook',
    { id: '9ef3034e9ee8b8c1', cells: 'chart' },
  ],
  [
    'https://observablehq.com/embed/4e1ffd6d2df015f9@latest?cell=*',
    'notebook',
    { id: '4e1ffd6d2df015f9', version: 'latest', cell: '*' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://www.observablehq.com/embed/9ef3034e9ee8b8c1', 'notebook', { id: '9ef3034e9ee8b8c1' }],
  ['https://observablehq.com/embed/9ef3034e9ee8b8c1/', 'notebook', { id: '9ef3034e9ee8b8c1' }],
]

const refusedPlayerValues: Array<string> = [
  'https://observablehq.com/embed/@neocartocnrs',
  'https://observablehq.com/embed/jakecoppinger/tfnsw',
  'https://observablehq.com/embed/d/abc123?cells=map',
  'https://observablehq.com/embed/x@y/borders?cells=map',
  'https://observablehq.com/embed/x3ac7dfcbdcb1dd2a@248?cells=map,css',
  'https://observablehq.com/embed/3ac7%3fdcbdcb1dd2a',
  'https://observablehq.com/@d3/sortable-bar-chart',
  'https://observablehq.com.evil.test/embed/@neocartocnrs/borders?cells=map',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://observablehq.com/embed/@neocartocnrs/borders@406?cells=viewof%20val,map&utm_source=feed',
    'https://observablehq.com/embed/@neocartocnrs/borders@406?cells=viewof%20val,map',
  ],
  [
    'https://observablehq.com/embed/9ef3034e9ee8b8c1?cells=chart&fbclid=IwAR0abc',
    'https://observablehq.com/embed/9ef3034e9ee8b8c1?cells=chart',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.observablehq.com/embed/9ef3034e9ee8b8c1',
    'https://observablehq.com/embed/9ef3034e9ee8b8c1',
  ],
  [
    'https://observablehq.com/embed/9ef3034e9ee8b8c1/',
    'https://observablehq.com/embed/9ef3034e9ee8b8c1',
  ],
]

describe('observable', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(observable, [value, expected], false)
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://observablehq.com/@alice'

      expect(observable.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user feed path on the page host', () => {
      const value = 'https://observablehq.com/documents/@alice.rss'

      expect(observable.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user feed path on the www page host', () => {
      const value = 'https://www.observablehq.com/documents/@alice.rss'

      expect(observable.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user document without the rss extension', () => {
      const value = 'https://api.observablehq.com/documents/@alice'

      expect(observable.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a document feed without the @ of an owner', () => {
      const value = 'https://api.observablehq.com/documents/alice.rss'

      expect(observable.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a collection feed without a collection', () => {
      const value = 'https://api.observablehq.com/collection/@acme.rss'

      expect(observable.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/documents/@alice.rss'

      expect(observable.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(observable, [value, expected], false)
    })

    it('should keep a feed already on the api host over https', () => {
      const value = 'https://api.observablehq.com/documents/@alice.rss'

      expect(getMainFeedUrl(value, [observable])).toBe(value)
    })

    it('should return undefined for a user feed path on the page host', () => {
      const value = 'http://observablehq.com/documents/@alice.rss'

      expect(getMainFeedUrl(value, [observable])).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the recent feed', () => {
      const value = observable.feeds.getFeedUrl('recent')
      const expected = 'https://api.observablehq.com/documents/public.rss'

      expect(value).toBe(expected)
    })

    it('should build the trending feed', () => {
      const value = observable.feeds.getFeedUrl('trending')
      const expected = 'https://api.observablehq.com/documents/trending.rss'

      expect(value).toBe(expected)
    })

    it('should build the collection feed of an owner', () => {
      const value = observable.feeds.getFeedUrl('collection', {
        values: {
          owner: 'acme',
          collection: 'visualization',
        },
      })
      const expected = 'https://api.observablehq.com/collection/@acme/visualization.rss'

      expect(value).toBe(expected)
    })

    it('should encode a space in a collection name', () => {
      const value = observable.feeds.getFeedUrl('collection', {
        values: {
          owner: 'acme',
          collection: 'data viz',
        },
      })
      const expected = 'https://api.observablehq.com/collection/@acme/data%20viz.rss'

      expect(value).toBe(expected)
    })

    it('should build the notebooks feed of an owner', () => {
      const value = observable.feeds.getFeedUrl('notebooks', { values: { owner: 'alice' } })
      const expected = 'https://api.observablehq.com/documents/@alice.rss'

      expect(value).toBe(expected)
    })

    it('should return undefined for a collection feed without an owner', () => {
      const value = observable.feeds.getFeedUrl('collection', {
        values: { collection: 'visualization' },
      })

      expect(value).toBeUndefined()
    })

    it('should return undefined for a notebooks feed without an owner', () => {
      const value = observable.feeds.getFeedUrl('notebooks')

      expect(value).toBeUndefined()
    })
  })

  describe('pages', () => {
    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://observablehq.com/Recent'
      const expected = 'recent'
      const page = observable.pages.readUrl(value)

      expect(page?.key).toBe(expected)
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(observable.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(observable.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(observable.pages, [value, key, params], true)
      })
    })
  })

  describe('favicons', () => {
    it('should build the API URL of a user with its pointer', () => {
      const value = { owner: 'mbostock' }
      const expected: FaviconEntry = {
        uri: 'https://api.observablehq.com/user/@mbostock',
        key: 'api',
        pointers: ['/avatar_url'],
      }

      expect(observable.favicons.getFaviconEntry('api', { values: value })).toEqual(expected)
    })
  })

  describe('embeds', () => {
    it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(observable.embeds, [value, key, params], false)
    })

    it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
      expect(observable.embeds.readUrl(value)).toBeUndefined()
    })

    it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(observable.embeds, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
        expectRead(observable.embeds, [value, key, params], true)
      })

      it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainUrl(observable.embeds, [value, expected], true)
      })
    })
  })
})
