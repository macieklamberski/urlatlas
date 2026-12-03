import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type {
  FaviconEntry,
  FaviconSpellings,
  FeedEntry,
  FeedHint,
  FeedSpellings,
} from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { deviantart } from './deviantart.js'

const feedClaimCases: Array<FeedClaimCase> = [
  [
    'https://backend.deviantart.com/rss.xml?type=deviation&q=by:alice%20sort:time%20meta:all',
    { key: 'deviantart:deviations' },
  ],
  [
    'https://backend.deviantart.com/rss.xml?type=deviation&q=gallery:alice/54361670',
    { key: 'deviantart:gallery' },
  ],
  [
    'https://backend.deviantart.com/rss.xml?type=deviation&q=favby:alice',
    { key: 'deviantart:favorites' },
  ],
  ['https://backend.deviantart.com/rss.xml?type=deviation&q=tag:green', { key: 'deviantart:tag' }],
  ['https://backend.deviantart.com/rss.xml?type=journal&q=by:alice', { key: 'deviantart:journal' }],
  ['https://backend.deviantart.com/rss.xml?q=special:dd', { key: 'deviantart:daily-deviations' }],
]

const feedEncodedCases: Array<FeedClaimCase> = [
  [
    'https://backend.deviantart.com/rss.xml?type=deviation&q=by%3Aalice%20sort%3Atime%20meta%3Aall',
    { key: 'deviantart:deviations' },
  ],
  [
    'https://backend.deviantart.com/rss.xml?type=deviation&q=by:alice+sort:time+meta:all',
    { key: 'deviantart:deviations' },
  ],
  [
    'https://backend.deviantart.com/rss.xml?type=deviation&q=gallery%3Aalice%2F30811007',
    { key: 'deviantart:gallery' },
  ],
  [
    'https://backend.deviantart.com/rss.xml?q=gallery%3Aalice%2F12345',
    { key: 'deviantart:gallery' },
  ],
  [
    'https://backend.deviantart.com/rss.xml?type=deviation&q=favby%3Aalice',
    { key: 'deviantart:favorites' },
  ],
  [
    'https://backend.deviantart.com/rss.xml?type=deviation&q=tag%3Aaliens',
    { key: 'deviantart:tag' },
  ],
  ['https://backend.deviantart.com/rss.xml?q=special%3Add', { key: 'deviantart:daily-deviations' }],
]

const feedDeviationsSpellings = [
  'https://backend.deviantart.com/rss.xml?type=deviation&q=by:alice',
  'https://backend.deviantart.com/rss.xml?q=by%3Aalice&type=gallery',
  'https://backend.deviantart.com/rss.xml?q=by%3Aalice',
  'https://backend.deviantart.com/rss.xml?order=5&q=by%3Aalice',
  'https://backend.deviantart.com/rss.xml?q=gallery%3Aalice',
  'http://backend.deviantart.com/rss.xml?q=by%3Aalice&type=gallery',
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://backend.deviantart.com/rss.xml?type=deviation&q=by:alice',
    'https://backend.deviantart.com/rss.xml?type=deviation&q=by:alice%20sort:time%20meta:all',
  ],
  [
    'https://backend.deviantart.com/rss.xml?type=gallery&q=by:alice',
    'https://backend.deviantart.com/rss.xml?type=deviation&q=by:alice%20sort:time%20meta:all',
  ],
  [
    'https://backend.deviantart.com/rss.xml?q=by:alice',
    'https://backend.deviantart.com/rss.xml?type=deviation&q=by:alice%20sort:time%20meta:all',
  ],
  [
    'https://backend.deviantart.com/rss.xml?q=gallery:alice',
    'https://backend.deviantart.com/rss.xml?type=deviation&q=by:alice%20sort:time%20meta:all',
  ],
  [
    'https://backend.deviantart.com/rss.xml?q=gallery:alice/12345',
    'https://backend.deviantart.com/rss.xml?type=deviation&q=gallery:alice/12345',
  ],
  [
    'https://backend.deviantart.com/rss.xml?type=deviation&q=special:dd',
    'https://backend.deviantart.com/rss.xml?q=special:dd',
  ],
  [
    'http://backend.deviantart.com/rss.xml?q=special:dd',
    'https://backend.deviantart.com/rss.xml?q=special:dd',
  ],
  [
    'https://backend.deviantart.com/rss.xml?type=deviation&q=tag:green',
    'https://backend.deviantart.com/rss.xml?type=deviation&q=tag:green',
  ],
  [
    'https://backend.deviantart.com/rss.xml?type=journal&q=by:alice',
    'https://backend.deviantart.com/rss.xml?type=journal&q=by:alice',
  ],
]

const pageCases: Array<PageCase> = [
  ['https://www.deviantart.com/alice', 'profile', { username: 'alice' }],
  ['https://www.deviantart.com/alice/', 'profile', { username: 'alice' }],
  ['https://www.deviantart.com/ArtistName', 'profile', { username: 'ArtistName' }],
  ['https://www.deviantart.com/x', 'profile', { username: 'x' }],
  ['https://www.deviantart.com/alice/gallery', 'profile', { username: 'alice' }],
  ['https://www.deviantart.com/alice/art/some-art-123', 'profile', { username: 'alice' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://deviantart.com/alice', 'profile', { username: 'alice' }],
  ['https://deviantart.com/some_user-name', 'profile', { username: 'some_user-name' }],
  ['https://deviantart.com/alice/gallery/all', 'profile', { username: 'alice' }],
  [
    'https://deviantart.com/alice/gallery/123456/folder-name',
    'folder',
    { username: 'alice', folderId: '123456' },
  ],
  [
    'https://deviantart.com/alice/Gallery/123456/folder-name',
    'folder',
    { username: 'alice', folderId: '123456' },
  ],
  ['https://deviantart.com/alice/favourites', 'favourites', { username: 'alice' }],
  ['https://deviantart.com/alice/Favourites', 'favourites', { username: 'alice' }],
  ['https://deviantart.com/alice/journal', 'journal', { username: 'alice' }],
  ['https://deviantart.com/alice/Journal', 'journal', { username: 'alice' }],
  ['https://deviantart.com/alice/journal/some-post-slug', 'journal', { username: 'alice' }],
  ['https://deviantart.com/tag/photography', 'tag', { tag: 'photography' }],
  ['https://deviantart.com/Tag/photography', 'tag', { tag: 'photography' }],
  ['https://deviantart.com/tag/caf%C3%A9', 'tag', { tag: 'café' }],
  ['https://www.deviantart.com/Daily-Deviations/', 'dailyDeviations', {}],
  ['https://deviantart.com/daily-deviations', 'dailyDeviations', {}],
]

const refusedPageValues: Array<string> = [
  'https://www.deviantart.com/a.b',
  'https://www.deviantart.com',
  'https://www.deviantart.com/',
  'https://example.com/alice',
  'https://www.artstation.com/alice',
  'not-a-url',
]

describe('deviantart', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = deviantart.feeds.readUrl(value)

      expect(deviantart.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedEncodedCases)('should return the hint of the encoded %s', (value, expected) => {
      const exactRead = deviantart.feeds.readUrl(value)

      expect(deviantart.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedDeviationsSpellings)('should return the deviations hint for %s', (value) => {
      const exactRead = deviantart.feeds.readUrl(value)

      const expected: FeedHint = { key: 'deviantart:deviations' }

      expect(deviantart.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return the deviations hint for a feed with the parameters reordered', () => {
      const value =
        'https://backend.deviantart.com/rss.xml?q=by%3Abob%20sort%3Atime%20meta%3Aall&type=deviation'
      const expected: FeedHint = { key: 'deviantart:deviations' }

      expect(deviantart.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the gallery hint for a folder feed without the deviation type', () => {
      const value = 'https://backend.deviantart.com/rss.xml?q=gallery:alice/12345'
      const expected: FeedHint = { key: 'deviantart:gallery' }

      expect(deviantart.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the journal hint for a journal feed with the parameters reordered', () => {
      const value = 'https://backend.deviantart.com/rss.xml?q=by%3Aalice&type=journal'
      const expected: FeedHint = { key: 'deviantart:journal' }

      expect(deviantart.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the journal hint for a journal feed beside another parameter', () => {
      const value = 'https://backend.deviantart.com/rss.xml?formatted=1&q=by%3Aalice&type=journal'
      const expected: FeedHint = { key: 'deviantart:journal' }

      expect(deviantart.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the daily deviations hint for the feed with the deviation type', () => {
      const value = 'https://backend.deviantart.com/rss.xml?type=deviation&q=special:dd'
      const expected: FeedHint = { key: 'deviantart:daily-deviations' }

      expect(deviantart.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for the journal query that serves the Popular feed', () => {
      const value = 'https://backend.deviantart.com/rss.xml?q=journal:alice'

      expect(deviantart.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an encoded journal query with the deviation type', () => {
      const value = 'https://backend.deviantart.com/rss.xml?type=deviation&q=journal%3Aalice'

      expect(deviantart.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag feed without the deviation type', () => {
      const value = 'https://backend.deviantart.com/rss.xml?q=tag:aliens'

      expect(deviantart.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a favorites feed without the deviation type', () => {
      const value = 'https://backend.deviantart.com/rss.xml?q=favby:alice'

      expect(deviantart.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a second type no row of the path lists', () => {
      const value =
        'https://backend.deviantart.com/rss.xml?type=deviation&q=tag:landscape&type=journal'

      expect(deviantart.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path without a query', () => {
      const value = 'https://backend.deviantart.com/rss.xml'

      expect(deviantart.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on the www host', () => {
      const value = 'https://www.deviantart.com/rss.xml?type=deviation&q=tag:aliens'

      expect(deviantart.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://www.deviantart.com/alice'

      expect(deviantart.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on another host', () => {
      const value = 'https://example.com/rss.xml?type=deviation&q=tag:aliens'

      expect(deviantart.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the deviations feed of a user with the sort and meta terms', () => {
      const value = { username: 'alice' }
      const expected =
        'https://backend.deviantart.com/rss.xml?type=deviation&q=by:alice%20sort:time%20meta:all'

      expect(deviantart.feeds.getFeedUrl('deviations', { values: value })).toBe(expected)
    })

    it('should build the gallery feed of a folder', () => {
      const value = {
        username: 'alice',
        folderId: '123456',
      }
      const expected =
        'https://backend.deviantart.com/rss.xml?type=deviation&q=gallery:alice/123456'

      expect(deviantart.feeds.getFeedUrl('gallery', { values: value })).toBe(expected)
    })

    it('should build the favorites feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://backend.deviantart.com/rss.xml?type=deviation&q=favby:alice'

      expect(deviantart.feeds.getFeedUrl('favorites', { values: value })).toBe(expected)
    })

    it('should build the tag feed', () => {
      const value = { tag: 'photography' }
      const expected = 'https://backend.deviantart.com/rss.xml?type=deviation&q=tag:photography'

      expect(deviantart.feeds.getFeedUrl('tag', { values: value })).toBe(expected)
    })

    it('should encode a space and an ampersand in a tag', () => {
      const value = { tag: 'black & white' }
      const expected =
        'https://backend.deviantart.com/rss.xml?type=deviation&q=tag:black%20%26%20white'

      expect(deviantart.feeds.getFeedUrl('tag', { values: value })).toBe(expected)
    })

    it('should build the journal feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://backend.deviantart.com/rss.xml?type=journal&q=by:alice'

      expect(deviantart.feeds.getFeedUrl('journal', { values: value })).toBe(expected)
    })

    it('should build the daily deviations feed', () => {
      const value = 'daily-deviations'
      const expected = 'https://backend.deviantart.com/rss.xml?q=special:dd'

      expect(deviantart.feeds.getFeedUrl(value)).toBe(expected)
    })

    it('should return undefined for a gallery feed without a folder', () => {
      const value = { username: 'alice' }

      expect(deviantart.feeds.getFeedUrl('gallery', { values: value })).toBeUndefined()
    })

    it('should return undefined for a deviations feed without a username', () => {
      const value = {}

      expect(deviantart.feeds.getFeedUrl('deviations', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the favorites feed with its hint', () => {
      const value = { username: 'alice' }
      const expected: FeedEntry = {
        uri: 'https://backend.deviantart.com/rss.xml?type=deviation&q=favby:alice',
        hint: { key: 'deviantart:favorites' },
      }

      expect(deviantart.feeds.getFeedEntry('favorites', { values: value })).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the five spellings of a deviations feed', () => {
      const value = { username: 'alice' }
      const expected: FeedSpellings = {
        uri: [
          'https://backend.deviantart.com/rss.xml?type=deviation&q=by:alice%20sort:time%20meta:all',
          'https://backend.deviantart.com/rss.xml?type=deviation&q=by:alice',
          'https://backend.deviantart.com/rss.xml?type=gallery&q=by:alice',
          'https://backend.deviantart.com/rss.xml?q=by:alice',
          'https://backend.deviantart.com/rss.xml?q=gallery:alice',
        ],
        hint: { key: 'deviantart:deviations' },
      }

      expect(deviantart.feeds.getFeedSpellings('deviations', { values: value })).toEqual(expected)
    })

    it('should return a folder feed with and without the deviation type', () => {
      const value = {
        username: 'alice',
        folderId: '123456',
      }
      const expected: FeedSpellings = {
        uri: [
          'https://backend.deviantart.com/rss.xml?type=deviation&q=gallery:alice/123456',
          'https://backend.deviantart.com/rss.xml?q=gallery:alice/123456',
        ],
        hint: { key: 'deviantart:gallery' },
      }

      expect(deviantart.feeds.getFeedSpellings('gallery', { values: value })).toEqual(expected)
    })

    it('should return the daily deviations feed without and with the deviation type', () => {
      const value = 'daily-deviations'
      const expected: FeedSpellings = {
        uri: [
          'https://backend.deviantart.com/rss.xml?q=special:dd',
          'https://backend.deviantart.com/rss.xml?type=deviation&q=special:dd',
        ],
        hint: { key: 'deviantart:daily-deviations' },
      }

      expect(deviantart.feeds.getFeedSpellings(value)).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = deviantart.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [deviantart])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should write a deviations feed as the table builds it as its main URL', () => {
      const value =
        'https://backend.deviantart.com/rss.xml?type=deviation&q=by:alice%20sort:time%20meta:all'
      const expected =
        'https://backend.deviantart.com/rss.xml?type=deviation&q=by:alice%20sort:time%20meta:all'

      expect(getMainFeedUrl(value, [deviantart])).toBe(expected)
    })

    it('should keep the daily deviations feed', () => {
      const value = 'https://backend.deviantart.com/rss.xml?q=special:dd'

      expect(getMainFeedUrl(value, [deviantart])).toBe(value)
    })

    it('should return undefined for the journal query that serves the Popular feed', () => {
      const value = 'https://backend.deviantart.com/rss.xml?q=journal:alice'

      expect(getMainFeedUrl(value, [deviantart])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://deviantart.com/Tag/photography'
      const page = deviantart.pages.readUrl(value)

      expect(page?.key).toBe('tag')
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = deviantart.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(deviantart.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = deviantart.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })

  describe('favicons', () => {
    it('should build each extension of an avatar under the lowercased letters of the name', () => {
      const value = { username: 'Yuumei' }
      const expected: FaviconSpellings = {
        uri: [
          'https://a.deviantart.net/avatars-big/y/u/yuumei.jpg',
          'https://a.deviantart.net/avatars-big/y/u/yuumei.gif',
          'https://a.deviantart.net/avatars-big/y/u/yuumei.png',
        ],
        key: 'icon',
      }

      expect(deviantart.favicons.getFaviconSpellings('icon', { values: value })).toEqual(expected)
    })

    it('should return the main spelling of an avatar as one string', () => {
      const value = { username: 'ArtistName' }
      const expected: FaviconEntry = {
        uri: 'https://a.deviantart.net/avatars-big/a/r/artistname.jpg',
        key: 'icon',
      }

      expect(deviantart.favicons.getFaviconEntry('icon', { values: value })).toEqual(expected)
    })

    it('should build no avatar for a name of one letter', () => {
      const value = { username: 'a' }

      expect(deviantart.favicons.getFaviconUrl('icon', { values: value })).toBeUndefined()
    })

    it('should write another extension as the jpg', () => {
      const value = 'https://a.deviantart.net/avatars-big/a/r/artistname.gif'
      const expected = 'https://a.deviantart.net/avatars-big/a/r/artistname.jpg'

      expect(deviantart.favicons.getMainFaviconUrl(value)).toBe(expected)
    })
  })
})
