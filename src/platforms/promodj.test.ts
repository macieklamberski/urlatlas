import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { promodj } from './promodj.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://promodj.com/dj.someartist/podcast.xml', { key: 'promodj:podcast' }],
  ['https://promodj.com/dj.someartist/podcast_alt.xml', { key: 'promodj:podcast' }],
  ['https://promodj.com/SomeArtist/podcast.xml', { key: 'promodj:podcast' }],
  ['https://promodj.com/dj.someartist/rss.xml', { key: 'promodj:content' }],
  ['https://promodj.com/dj.someartist/blog.xml', { key: 'promodj:blog' }],
  ['https://promodj.com/dj.someartist/bookmarks.xml', { key: 'promodj:favorites' }],
  ['https://promodj.com/dj.someartist/avisha.xml', { key: 'promodj:events' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['http://www.promodj.com/SomeArtist/podcast.xml', { key: 'promodj:podcast' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://promodj.com/dj.someartist/podcast_alt.xml',
    'https://promodj.com/dj.someartist/podcast.xml',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://www.promodj.com/SomeArtist/podcast.xml', 'https://promodj.com/SomeArtist/podcast.xml'],
]

const pageCases: Array<PageCase> = [
  ['https://promodj.com/someartist', 'profile', { username: 'someartist' }],
  [
    'https://promodj.com/someartist/mixes/1234567/Summer_Mix',
    'profile',
    { username: 'someartist' },
  ],
  ['https://promodj.com/dj.someartist', 'profile', { username: 'dj.someartist' }],
  ['https://promodj.com/SomeArtist', 'profile', { username: 'SomeArtist' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.promodj.com/someartist', 'profile', { username: 'someartist' }],
]

const refusedPageValues: Array<string> = [
  'https://promodj.com/',
  'https://example.com/someartist',
  'https://example.com/',
  'not-a-url',
]

describe('promodj', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = promodj.feeds.readUrl(value)

      expect(promodj.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://promodj.com/dj.someartist'

      expect(promodj.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a genre feed', () => {
      const value = 'https://promodj.com/mixes/house/rss.xml'

      expect(promodj.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed file at the site root', () => {
      const value = 'https://promodj.com/rss.xml'

      expect(promodj.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a file no row names', () => {
      const value = 'https://promodj.com/dj.someartist/music.xml'

      expect(promodj.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another subdomain', () => {
      const value = 'https://m.promodj.com/dj.someartist/rss.xml'

      expect(promodj.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/dj.someartist/podcast.xml'

      expect(promodj.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(promodj.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the podcast feed of a user', () => {
      const value = { username: 'dj.someartist' }
      const expected = 'https://promodj.com/dj.someartist/podcast.xml'

      expect(promodj.feeds.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should keep the case of a username', () => {
      const value = { username: 'SomeArtist' }
      const expected = 'https://promodj.com/SomeArtist/podcast.xml'

      expect(promodj.feeds.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should return undefined for the podcast feed without a username', () => {
      const value = {}

      expect(promodj.feeds.getFeedUrl('podcast', { values: value })).toBeUndefined()
    })

    it('should build the content feed of a user', () => {
      const value = { username: 'dj.someartist' }
      const expected = 'https://promodj.com/dj.someartist/rss.xml'

      expect(promodj.feeds.getFeedUrl('content', { values: value })).toBe(expected)
    })

    it('should build the blog feed of a user', () => {
      const value = { username: 'dj.someartist' }
      const expected = 'https://promodj.com/dj.someartist/blog.xml'

      expect(promodj.feeds.getFeedUrl('blog', { values: value })).toBe(expected)
    })

    it('should build the favorites feed of a user at bookmarks.xml', () => {
      const value = { username: 'dj.someartist' }
      const expected = 'https://promodj.com/dj.someartist/bookmarks.xml'

      expect(promodj.feeds.getFeedUrl('favorites', { values: value })).toBe(expected)
    })

    it('should build the events feed of a user at avisha.xml', () => {
      const value = { username: 'dj.someartist' }
      const expected = 'https://promodj.com/dj.someartist/avisha.xml'

      expect(promodj.feeds.getFeedUrl('events', { values: value })).toBe(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the podcast feed at podcast.xml and at podcast_alt.xml', () => {
      const value = { username: 'dj.someartist' }
      const expected: FeedSpellings = {
        uri: [
          'https://promodj.com/dj.someartist/podcast.xml',
          'https://promodj.com/dj.someartist/podcast_alt.xml',
        ],
        hint: { key: 'promodj:podcast' },
      }

      expect(promodj.feeds.getFeedSpellings('podcast', { values: value })).toEqual(expected)
    })

    it('should return the blog feed in its one spelling', () => {
      const value = { username: 'dj.someartist' }
      const expected: FeedEntry = {
        uri: 'https://promodj.com/dj.someartist/blog.xml',
        hint: { key: 'promodj:blog' },
      }

      expect(promodj.feeds.getFeedSpellings('blog', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = promodj.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [promodj])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a podcast feed already on its main URL', () => {
      const value = 'https://promodj.com/dj.someartist/podcast.xml'

      expect(getMainFeedUrl(value, [promodj])).toBe(value)
    })

    it('should keep a content feed, which is no alias of the podcast', () => {
      const value = 'https://promodj.com/dj.someartist/rss.xml'

      expect(getMainFeedUrl(value, [promodj])).toBe(value)
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://promodj.com/dj.someartist'

      expect(getMainFeedUrl(value, [promodj])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [promodj])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = promodj.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(promodj.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = promodj.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
