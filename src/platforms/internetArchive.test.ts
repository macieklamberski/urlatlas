import { describe, expect, it } from 'bun:test'
import type { FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectSchemeRead } from './cases.js'
import { internetArchive } from './internetArchive.js'

const feedClaimCases: Array<FeedClaimCase> = [
  [
    'https://archive.org/services/collection-rss.php?collection=example-collection',
    { key: 'internet-archive:collection' },
  ],
  [
    'https://cors.archive.org/services/collection-rss.php?collection=Example_Collection',
    { key: 'internet-archive:collection' },
  ],
  [
    'https://archive.org/services/collection-rss.php?query=subject:Example-Subject',
    { key: 'internet-archive:search' },
  ],
  [
    'https://archive.org/services/collection-rss.php?query=creator%3A%22Alice-Example%22',
    { key: 'internet-archive:search' },
  ],
  [
    'https://archive.org/services/collection-rss.php?query=creator%3A%28Alice%29+AND+-description%3A%28Example%29',
    { key: 'internet-archive:search' },
  ],
  [
    'http://archive.org/services/collection-rss.php?query=subject%3Aexample',
    { key: 'internet-archive:search' },
  ],
  [
    'https://cors.archive.org/services/collection-rss.php?query=example',
    { key: 'internet-archive:search' },
  ],
  [
    'http://archive.org/advancedsearch.php?output=rss&q=creator%3Aalice',
    { key: 'internet-archive:search' },
  ],
  [
    'https://archive.org/advancedsearch.php?fl%5B%5D=identifier&output=rss&q=creator%3Aalice&rows=50',
    { key: 'internet-archive:search' },
  ],
  [
    'http://archive.org/services/collection-rss.php?mediatype=audio',
    { key: 'internet-archive:mediatype' },
  ],
  [
    'https://cors.archive.org/services/collection-rss.php?mediatype=movies',
    { key: 'internet-archive:mediatype' },
  ],
  [
    'https://archive.org/iathreads/posts-display-new.php?forum=example&mode=rss',
    { key: 'internet-archive:forum' },
  ],
  [
    'http://archive.org/iathreads/posts-display-new.php?forum=example&mode=rss',
    { key: 'internet-archive:forum' },
  ],
  [
    'https://cors.archive.org/iathreads/posts-display-new.php?forum=example&mode=rss',
    { key: 'internet-archive:forum' },
  ],
  ['https://archive.org/bookmarks/alice?output=rss', { key: 'internet-archive:bookmarks' }],
  ['https://cors.archive.org/bookmarks/brewster?output=rss', { key: 'internet-archive:bookmarks' }],
  [
    'https://cors.archive.org/advancedsearch.php?q=collection%3Aetree&output=rss',
    { key: 'internet-archive:search' },
  ],
  [
    'http://web1.archive.org/services/collection-rss.php?collection=adviews_unguentine',
    { key: 'internet-archive:collection' },
  ],
  [
    'http://feeds.archive.org/services/collection-rss.php?collection=zeste',
    { key: 'internet-archive:collection' },
  ],
  [
    'http://webdev.archive.org/services/collection-rss.php?mediatype=software',
    { key: 'internet-archive:mediatype' },
  ],
  [
    'http://recall.archive.org/services/collection-rss.php?mediatype=movies',
    { key: 'internet-archive:mediatype' },
  ],
  [
    'http://movie0.archive.org/services/collection-rss.php?collection=etree',
    { key: 'internet-archive:collection' },
  ],
  [
    'http://web1.archive.org/iathreads/posts-display-new.php?forum=etree&mode=rss',
    { key: 'internet-archive:forum' },
  ],
  ['http://web1.archive.org/bookmarks/brewster?output=rss', { key: 'internet-archive:bookmarks' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  [
    'https://www.archive.org/services/collection-rss.php?query=subject%3Aexample',
    { key: 'internet-archive:search' },
  ],
  [
    'http://www.archive.org/services/collection-rss.php?query=subject%3Aexample',
    { key: 'internet-archive:search' },
  ],
  [
    'http://www.archive.org/services/collection-rss.php?mediatype=audio',
    { key: 'internet-archive:mediatype' },
  ],
  ['https://www.archive.org/bookmarks/alice?output=rss', { key: 'internet-archive:bookmarks' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://cors.archive.org/services/collection-rss.php?collection=Example_Collection',
    'https://archive.org/services/collection-rss.php?collection=Example_Collection',
  ],
  [
    'https://cors.archive.org/services/collection-rss.php?query=example',
    'https://archive.org/services/collection-rss.php?query=example',
  ],
  [
    'http://archive.org/advancedsearch.php?output=rss&q=creator%3Aalice',
    'http://archive.org/advancedsearch.php?q=creator:alice&output=rss',
  ],
  [
    'https://cors.archive.org/services/collection-rss.php?mediatype=movies',
    'https://archive.org/services/collection-rss.php?mediatype=movies',
  ],
  [
    'https://cors.archive.org/iathreads/posts-display-new.php?forum=example&mode=rss',
    'https://archive.org/iathreads/posts-display-new.php?forum=example&mode=rss',
  ],
  [
    'http://archive.org/services/collection-rss.php?query=subject%3Aexample',
    'http://archive.org/services/collection-rss.php?query=subject:example',
  ],
  [
    'http://archive.org/iathreads/posts-display-new.php?forum=example&mode=rss',
    'http://archive.org/iathreads/posts-display-new.php?forum=example&mode=rss',
  ],
  [
    'http://web1.archive.org/services/collection-rss.php?collection=adviews_unguentine',
    'http://archive.org/services/collection-rss.php?collection=adviews_unguentine',
  ],
  [
    'http://movie0.archive.org/services/collection-rss.php?collection=etree',
    'http://archive.org/services/collection-rss.php?collection=etree',
  ],
  [
    'https://cors.archive.org/bookmarks/brewster?output=rss',
    'https://archive.org/bookmarks/brewster?output=rss',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://www.archive.org/services/collection-rss.php?query=subject%3Aexample',
    'https://archive.org/services/collection-rss.php?query=subject:example',
  ],
  [
    'http://www.archive.org/services/collection-rss.php?mediatype=audio',
    'http://archive.org/services/collection-rss.php?mediatype=audio',
  ],
  [
    'https://www.archive.org/bookmarks/alice?output=rss',
    'https://archive.org/bookmarks/alice?output=rss',
  ],
]

const pageCases: Array<PageCase> = [
  ['https://archive.org/details/oldtimeradio', 'collection', { collection: 'oldtimeradio' }],
  [
    'https://archive.org/details/oldtimeradio?tab=about',
    'collection',
    { collection: 'oldtimeradio' },
  ],
  ['https://archive.org/details/@alice', 'account', { user: 'alice' }],
  ['https://archive.org/details/@alice/uploads', 'account', { user: 'alice' }],
  ['https://archive.org/search?query=apollo', 'search', { query: 'apollo' }],
  [
    'https://archive.org/search?query=apollo&sin=TXT',
    'textSearch',
    { query: 'apollo', sin: 'TXT' },
  ],
  ['https://archive.org/details/gd1977-05-08', 'collection', { collection: 'gd1977-05-08' }],
  ['https://archive.org/details/GratefulDead', 'collection', { collection: 'GratefulDead' }],
  [
    'https://archive.org/search?query=creator%3A%22Elf+Eldridge+and+Aimee+Whitcroft%22',
    'search',
    { query: 'creator:"Elf Eldridge and Aimee Whitcroft"' },
  ],
  [
    'https://archive.org/search?query=subject%3AEqualizing-X-Distort',
    'search',
    { query: 'subject:Equalizing-X-Distort' },
  ],
  ['https://archive.org/search?query=apollo+11', 'search', { query: 'apollo 11' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://archive.org/details/oldtimeradio/', 'collection', { collection: 'oldtimeradio' }],
  ['https://www.archive.org/details/oldtimeradio', 'collection', { collection: 'oldtimeradio' }],
  ['https://archive.org/Details/oldtimeradio', 'collection', { collection: 'oldtimeradio' }],
  ['https://archive.org/Search?query=apollo', 'search', { query: 'apollo' }],
]

const refusedPageValues: Array<string> = [
  'https://archive.org/details/oldtimeradio/some-file',
  'https://archive.org/details/',
  'https://archive.org/',
  'https://example.com/details/oldtimeradio',
  'https://archive.org/search?query=',
  'https://archive.org/search',
  'https://archive.org/searchable?query=apollo',
  'https://cors.archive.org/services/collection-rss.php?collection=Film_Noir',
  'http://archive.org/services/collection-rss.php?mediatype=audio',
  'not-a-url',
]

describe('internetArchive', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(internetArchive, [value, expected], false)
    })

    it('should return undefined for the feed of every item', () => {
      const value = 'https://archive.org/services/collection-rss.php'

      expect(internetArchive.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed with an empty query', () => {
      const value = 'https://archive.org/services/collection-rss.php?query='

      expect(internetArchive.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an advanced search without the rss output', () => {
      const value = 'https://archive.org/advancedsearch.php?q=creator%3Aalice'

      expect(internetArchive.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a forum listing without the rss mode', () => {
      const value = 'https://archive.org/iathreads/posts-display-new.php?forum=example'

      expect(internetArchive.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a bookmarks page without the rss output', () => {
      const value = 'https://archive.org/bookmarks/alice'

      expect(internetArchive.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a search page', () => {
      const value = 'https://archive.org/search?query=subject%3Aexample'

      expect(internetArchive.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a collection page', () => {
      const value = 'https://archive.org/details/example-collection'

      expect(internetArchive.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another archive.org subdomain', () => {
      const value =
        'https://web.archive.org/services/collection-rss.php?collection=example-collection'

      expect(internetArchive.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a site stub host', () => {
      const value =
        'https://www.shameface.com.wstub.archive.org/services/collection-rss.php?collection=example'

      expect(internetArchive.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/services/collection-rss.php?query=subject%3Aexample'

      expect(internetArchive.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(internetArchive, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(internetArchive, [value, expected], false)
    })

    it('should keep a feed already on archive.org over https', () => {
      const value = 'https://archive.org/services/collection-rss.php?collection=example-collection'

      expect(getMainFeedUrl(value, [internetArchive])).toBe(value)
    })

    it('should keep an advanced search feed with a row count on its own endpoint', () => {
      const value =
        'https://archive.org/advancedsearch.php?q=creator%3Aalice&output=rss&fl%5B%5D=identifier&rows=50'
      const expected =
        'https://archive.org/advancedsearch.php?q=creator:alice&output=rss&fl%5B%5D=identifier&rows=50'

      expect(getMainFeedUrl(value, [internetArchive])).toBe(expected)
    })

    it('should return undefined for a collection page', () => {
      const value = 'http://www.archive.org/details/example-collection'

      expect(getMainFeedUrl(value, [internetArchive])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(internetArchive, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the collection feed and keep the case of the identifier', () => {
      const value = internetArchive.feeds.getFeedUrl('collection', {
        values: {
          collection: 'ExampleCollection',
        },
      })
      const expected =
        'https://archive.org/services/collection-rss.php?collection=ExampleCollection'

      expect(value).toBe(expected)
    })

    it('should build the search feed of a query', () => {
      const value = internetArchive.feeds.getFeedUrl('search', { values: { query: 'example' } })
      const expected = 'https://archive.org/services/collection-rss.php?query=example'

      expect(value).toBe(expected)
    })

    it('should write a colon in the search query as is', () => {
      const value = internetArchive.feeds.getFeedUrl('search', {
        values: { query: 'subject:Example-Subject' },
      })
      const expected =
        'https://archive.org/services/collection-rss.php?query=subject:Example-Subject'

      expect(value).toBe(expected)
    })

    it('should write a space in the search query as %20', () => {
      const value = internetArchive.feeds.getFeedUrl('search', { values: { query: 'example 11' } })
      const expected = 'https://archive.org/services/collection-rss.php?query=example%2011'

      expect(value).toBe(expected)
    })

    it('should escape the quotes of a search query', () => {
      const value = internetArchive.feeds.getFeedUrl('search', {
        values: {
          query: 'creator:"Alice Example and Bob Example"',
        },
      })
      const expected =
        'https://archive.org/services/collection-rss.php?query=creator:%22Alice%20Example%20and%20Bob%20Example%22'

      expect(value).toBe(expected)
    })

    it('should encode an ampersand in the search query', () => {
      const value = internetArchive.feeds.getFeedUrl('search', { values: { query: 'rock & roll' } })
      const expected = 'https://archive.org/services/collection-rss.php?query=rock%20%26%20roll'

      expect(value).toBe(expected)
    })

    it('should build the forum feed of a collection', () => {
      const value = internetArchive.feeds.getFeedUrl('forum', {
        values: { forum: 'example-collection' },
      })
      const expected =
        'https://archive.org/iathreads/posts-display-new.php?forum=example-collection&mode=rss'

      expect(value).toBe(expected)
    })

    it('should build the media type feed', () => {
      const value = internetArchive.feeds.getFeedUrl('mediatype', {
        values: { mediatype: 'audio' },
      })
      const expected = 'https://archive.org/services/collection-rss.php?mediatype=audio'

      expect(value).toBe(expected)
    })

    it('should build the bookmarks feed of an account', () => {
      const value = internetArchive.feeds.getFeedUrl('bookmarks', { values: { user: 'alice' } })
      const expected = 'https://archive.org/bookmarks/alice?output=rss'

      expect(value).toBe(expected)
    })

    it('should encode a space in the account of a bookmarks feed', () => {
      const value = internetArchive.feeds.getFeedUrl('bookmarks', {
        values: { user: 'alice example' },
      })
      const expected = 'https://archive.org/bookmarks/alice%20example?output=rss'

      expect(value).toBe(expected)
    })

    it('should return undefined for a search feed without a query', () => {
      const value = internetArchive.feeds.getFeedUrl('search')

      expect(value).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should list the spelling of a search feed on the mirror host it is given', () => {
      const value = internetArchive.feeds.getFeedSpellings('search', {
        values: { query: 'example', scheme: 'https', host: 'cors.archive.org' },
      })
      const expected: FeedSpellings = {
        uri: [
          'https://archive.org/services/collection-rss.php?query=example',
          'https://cors.archive.org/services/collection-rss.php?query=example',
        ],
        hint: { key: 'internet-archive:search' },
      }

      expect(value).toEqual(expected)
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(internetArchive.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(internetArchive.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://archive.org/Details/oldtimeradio'
      const page = internetArchive.pages.readUrl(value)

      expect(page?.key).toBe('collection')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectSchemeRead(internetArchive.pages, [value, key, params], true)
      })
    })
  })
})
