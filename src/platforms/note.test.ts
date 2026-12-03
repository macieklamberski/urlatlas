import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FaviconEntry, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { note } from './note.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://note.com/rss', { key: 'note:featured' }],
  ['https://note.mu/rss', { key: 'note:featured' }],
  ['https://note.com/hashtag/AI/rss', { key: 'note:hashtag' }],
  ['https://note.com/hashtag/%E6%9D%BE%E5%B1%8B/rss', { key: 'note:hashtag' }],
  ['https://note.mu/hashtag/AI/rss', { key: 'note:hashtag' }],
  ['https://note.com/notemag/m/m7244518f06ae/rss', { key: 'note:magazine' }],
  ['https://note.mu/notemag/m/m7244518f06ae/rss', { key: 'note:magazine' }],
  ['https://note.com/bob_smith/rss', { key: 'note:blog' }],
  ['https://note.com/alice%20/rss', { key: 'note:blog' }],
  ['http://note.com/bob_smith/rss', { key: 'note:blog' }],
  ['https://note.mu/alice/rss', { key: 'note:blog' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.note.com/bob_smith/rss', { key: 'note:blog' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://note.mu/rss', 'https://note.com/rss'],
  ['https://note.mu/hashtag/AI/rss', 'https://note.com/hashtag/AI/rss'],
  ['https://note.mu/notemag/m/m7244518f06ae/rss', 'https://note.com/notemag/m/m7244518f06ae/rss'],
  ['https://note.mu/alice/rss', 'https://note.com/alice/rss'],
  ['http://note.com/bob_smith/rss', 'https://note.com/bob_smith/rss'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.note.com/bob_smith/rss', 'https://note.com/bob_smith/rss'],
]

const feedLeftAloneUrls = ['https://note.com/rss/', 'https://note.com/bob_smith/rss/']

const pageCases: Array<PageCase> = [
  [
    'https://note.com/bob_smith',
    'user',
    { host: 'note.com', username: 'bob_smith', scheme: 'https' },
  ],
  [
    'https://note.com/bob_smith/n/some-note',
    'note',
    { host: 'note.com', username: 'bob_smith', note: 'some-note', scheme: 'https' },
  ],
  ['https://note.mu/alice', 'user', { host: 'note.mu', username: 'alice', scheme: 'https' }],
  [
    'https://note.com/notemag/m/m7244518f06ae',
    'magazine',
    { host: 'note.com', username: 'notemag', magazine: 'm7244518f06ae', scheme: 'https' },
  ],
  ['https://note.com/hashtag/AI', 'hashtag', { host: 'note.com', tag: 'AI', scheme: 'https' }],
  ['https://note.com/tag/AI', 'hashtag', { host: 'note.com', tag: 'AI', scheme: 'https' }],
  ['https://note.com/', 'home', { host: 'note.com', scheme: 'https' }],
  ['https://note.com', 'home', { host: 'note.com', scheme: 'https' }],
  [
    'https://note.com/bob_smith/n/n1234567890ab',
    'note',
    { host: 'note.com', username: 'bob_smith', note: 'n1234567890ab', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://note.com/notemag/M/m7244518f06ae',
    'magazine',
    { host: 'note.com', username: 'notemag', magazine: 'm7244518f06ae', scheme: 'https' },
  ],
  ['https://note.com/Hashtag/AI', 'hashtag', { host: 'note.com', tag: 'AI', scheme: 'https' }],
]

const refusedPageValues: Array<string> = [
  'https://note.com/robots.txt',
  'https://example.com/alice',
  'https://example.com',
  'not-a-url',
]

describe('note', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = note.feeds.readUrl(value)

      expect(note.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://note.com/bob_smith'

      expect(note.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a hashtag page', () => {
      const value = 'https://note.com/hashtag/AI'

      expect(note.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the homepage', () => {
      const value = 'https://note.com/'

      expect(note.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path under /tag, where the hashtag page lives', () => {
      const value = 'https://note.com/tag/AI/rss'

      expect(note.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path under a note', () => {
      const value = 'https://note.com/bob_smith/n/n123/rss'

      expect(note.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a magazine feed without a magazine', () => {
      const value = 'https://note.com/bob_smith/m/rss'

      expect(note.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a file in place of the username', () => {
      const value = 'https://note.com/robots.txt/rss'

      expect(note.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a magazine feed under a file in place of the username', () => {
      const value = 'https://note.com/robots.txt/m/m7244518f06ae/rss'

      expect(note.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/bob_smith/rss'

      expect(note.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(note.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the featured feed', () => {
      const expected = 'https://note.com/rss'

      expect(note.feeds.getFeedUrl('featured')).toBe(expected)
    })

    it('should build the feed of a hashtag', () => {
      const value = { tag: 'AI' }
      const expected = 'https://note.com/hashtag/AI/rss'

      expect(note.feeds.getFeedUrl('hashtag', { values: value })).toBe(expected)
    })

    it('should encode a non-ASCII hashtag', () => {
      const value = { tag: '松屋' }
      const expected = 'https://note.com/hashtag/%E6%9D%BE%E5%B1%8B/rss'

      expect(note.feeds.getFeedUrl('hashtag', { values: value })).toBe(expected)
    })

    it('should return undefined for the hashtag feed without a tag', () => {
      const value = {}

      expect(note.feeds.getFeedUrl('hashtag', { values: value })).toBeUndefined()
    })

    it('should build the feed of a magazine', () => {
      const value = {
        username: 'notemag',
        magazine: 'm7244518f06ae',
      }
      const expected = 'https://note.com/notemag/m/m7244518f06ae/rss'

      expect(note.feeds.getFeedUrl('magazine', { values: value })).toBe(expected)
    })

    it('should return undefined for the magazine feed without a magazine', () => {
      const value = { username: 'notemag' }

      expect(note.feeds.getFeedUrl('magazine', { values: value })).toBeUndefined()
    })

    it('should build the blog feed of a user', () => {
      const value = { username: 'bob_smith' }
      const expected = 'https://note.com/bob_smith/rss'

      expect(note.feeds.getFeedUrl('blog', { values: value })).toBe(expected)
    })

    it('should return undefined for the blog feed of a file in place of the username', () => {
      const value = { username: 'robots.txt' }

      expect(note.feeds.getFeedUrl('blog', { values: value })).toBeUndefined()
    })

    it('should return undefined for the blog feed without a username', () => {
      const value = {}

      expect(note.feeds.getFeedUrl('blog', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the featured feed on note.com and on note.mu', () => {
      const expected: FeedSpellings = {
        uri: ['https://note.com/rss', 'https://note.mu/rss'],
        hint: { key: 'note:featured' },
      }

      expect(note.feeds.getFeedSpellings('featured')).toEqual(expected)
    })

    it('should return the hashtag feed on note.com and on note.mu', () => {
      const value = { tag: 'AI' }
      const expected: FeedSpellings = {
        uri: ['https://note.com/hashtag/AI/rss', 'https://note.mu/hashtag/AI/rss'],
        hint: { key: 'note:hashtag' },
      }

      expect(note.feeds.getFeedSpellings('hashtag', { values: value })).toEqual(expected)
    })

    it('should return the magazine feed on note.com and on note.mu', () => {
      const value = {
        username: 'notemag',
        magazine: 'm7244518f06ae',
      }
      const expected: FeedSpellings = {
        uri: [
          'https://note.com/notemag/m/m7244518f06ae/rss',
          'https://note.mu/notemag/m/m7244518f06ae/rss',
        ],
        hint: { key: 'note:magazine' },
      }

      expect(note.feeds.getFeedSpellings('magazine', { values: value })).toEqual(expected)
    })

    it('should return the blog feed on note.com and on note.mu', () => {
      const value = { username: 'bob_smith' }
      const expected: FeedSpellings = {
        uri: ['https://note.com/bob_smith/rss', 'https://note.mu/bob_smith/rss'],
        hint: { key: 'note:blog' },
      }

      expect(note.feeds.getFeedSpellings('blog', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [note])).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = note.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [note])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a blog feed already on its main URL', () => {
      const value = 'https://note.com/bob_smith/rss'

      expect(getMainFeedUrl(value, [note])).toBe(value)
    })

    it('should keep the featured feed already on its main URL', () => {
      const value = 'https://note.com/rss'

      expect(getMainFeedUrl(value, [note])).toBe(value)
    })

    it('should return undefined for a file in place of the username on note.mu', () => {
      const value = 'https://note.mu/robots.txt/rss'

      expect(getMainFeedUrl(value, [note])).toBeUndefined()
    })

    it('should return undefined for a profile page on note.mu', () => {
      const value = 'https://note.mu/alice'

      expect(getMainFeedUrl(value, [note])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [note])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = note.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(note.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://note.com/bob_smith/N/some-note'
      const page = note.pages.readUrl(value)

      expect(page?.key).toBe('note')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = note.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })

  describe('favicons', () => {
    it('should build the creators API URL of a user with its pointer', () => {
      const value = { username: 'info' }
      const expected: FaviconEntry = {
        uri: 'https://note.com/api/v2/creators/info',
        key: 'api',
        pointers: ['/data/profileImageUrl'],
      }

      expect(note.favicons.getFaviconEntry('api', { values: value })).toEqual(expected)
    })
  })
})
