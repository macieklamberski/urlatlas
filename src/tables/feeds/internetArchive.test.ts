import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedSpellings } from '../../types.js'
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

describe('internetArchive', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(internetArchive, [value, expected], false)
    })

    it('should return undefined for the feed of every item', () => {
      const value = 'https://archive.org/services/collection-rss.php'

      expect(internetArchive.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an advanced search without the rss output', () => {
      const value = 'https://archive.org/advancedsearch.php?q=creator%3Aalice'

      expect(internetArchive.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a forum listing without the rss mode', () => {
      const value = 'https://archive.org/iathreads/posts-display-new.php?forum=example'

      expect(internetArchive.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a bookmarks page without the rss output', () => {
      const value = 'https://archive.org/bookmarks/alice'

      expect(internetArchive.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a search page', () => {
      const value = 'https://archive.org/search?query=subject%3Aexample'

      expect(internetArchive.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a collection page', () => {
      const value = 'https://archive.org/details/example-collection'

      expect(internetArchive.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another archive.org subdomain', () => {
      const value =
        'https://web.archive.org/services/collection-rss.php?collection=example-collection'

      expect(internetArchive.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a site stub host', () => {
      const value =
        'https://www.shameface.com.wstub.archive.org/services/collection-rss.php?collection=example'

      expect(internetArchive.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/services/collection-rss.php?query=subject%3Aexample'

      expect(internetArchive.getFeedHint(value)).toBeUndefined()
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

      expect(internetArchive.getMainFeedUrl(value)).toBe(value)
    })

    it('should keep an advanced search feed with a row count on its own endpoint', () => {
      const value =
        'https://archive.org/advancedsearch.php?q=creator%3Aalice&output=rss&fl%5B%5D=identifier&rows=50'
      const expected =
        'https://archive.org/advancedsearch.php?q=creator:alice&output=rss&fl%5B%5D=identifier&rows=50'

      expect(internetArchive.getMainFeedUrl(value)).toBe(expected)
    })

    it('should return undefined for a collection page', () => {
      const value = 'http://www.archive.org/details/example-collection'

      expect(internetArchive.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(internetArchive, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the collection feed and keep the case of the identifier', () => {
      const value = internetArchive.getFeedUrl('collection', {
        values: {
          collection: 'ExampleCollection',
        },
      })
      const expected =
        'https://archive.org/services/collection-rss.php?collection=ExampleCollection'

      expect(value).toBe(expected)
    })

    it('should build the search feed of a query', () => {
      const value = internetArchive.getFeedUrl('search', { values: { query: 'example' } })
      const expected = 'https://archive.org/services/collection-rss.php?query=example'

      expect(value).toBe(expected)
    })

    it('should build the forum feed of a collection', () => {
      const value = internetArchive.getFeedUrl('forum', {
        values: { forum: 'example-collection' },
      })
      const expected =
        'https://archive.org/iathreads/posts-display-new.php?forum=example-collection&mode=rss'

      expect(value).toBe(expected)
    })

    it('should build the media type feed', () => {
      const value = internetArchive.getFeedUrl('mediatype', {
        values: { mediatype: 'audio' },
      })
      const expected = 'https://archive.org/services/collection-rss.php?mediatype=audio'

      expect(value).toBe(expected)
    })

    it('should build the bookmarks feed of an account', () => {
      const value = internetArchive.getFeedUrl('bookmarks', { values: { user: 'alice' } })
      const expected = 'https://archive.org/bookmarks/alice?output=rss'

      expect(value).toBe(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should list the spelling of a search feed on the mirror host it is given', () => {
      const value = internetArchive.getFeedSpellings('search', {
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
})
