import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { goodreads } from './goodreads.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.goodreads.com/review/list_rss/12345', { key: 'goodreads:reviews' }],
  ['https://www.goodreads.com/review/list_rss/12345?page=6', { key: 'goodreads:reviews' }],
  [
    'https://www.goodreads.com/review/list_rss/12345?shelf=currently-reading',
    { key: 'goodreads:shelf' },
  ],
  ['https://www.goodreads.com/review/list_rss/12345?shelf=read', { key: 'goodreads:shelf' }],
  [
    'https://www.goodreads.com/review/list_rss/12345?page=1&shelf=%23ALL%23',
    { key: 'goodreads:shelf' },
  ],
  ['https://www.goodreads.com/user/updates_rss/12345', { key: 'goodreads:updates' }],
  ['https://www.goodreads.com/user/updates_rss/12345?v=as', { key: 'goodreads:updates' }],
  [
    'https://www.goodreads.com/review/list_rss/12345?key=abc123&shelf=read',
    { key: 'goodreads:private-shelf' },
  ],
  [
    'https://www.goodreads.com/review/list_rss/12345?shelf=read&key=abc123',
    { key: 'goodreads:private-shelf' },
  ],
  [
    'https://www.goodreads.com/review/list_rss/12345?key=abc123',
    { key: 'goodreads:private-reviews' },
  ],
  [
    'https://www.goodreads.com/user/updates_rss/12345?key=abc123',
    { key: 'goodreads:private-updates' },
  ],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['http://goodreads.com/review/list_rss/12345', { key: 'goodreads:reviews' }],
  ['https://goodreads.com/review/list_rss/12345', { key: 'goodreads:reviews' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'http://www.goodreads.com/user/updates_rss/12345',
    'https://www.goodreads.com/user/updates_rss/12345',
  ],
  [
    'https://www.goodreads.com/review/list_rss/12345?shelf=read&key=abc123',
    'https://www.goodreads.com/review/list_rss/12345?key=abc123&shelf=read',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://goodreads.com/review/list_rss/12345', 'https://www.goodreads.com/review/list_rss/12345'],
  [
    'https://goodreads.com/review/list_rss/12345',
    'https://www.goodreads.com/review/list_rss/12345',
  ],
]

const feedMainUrls = [
  'https://www.goodreads.com/review/list_rss/12345',
  'https://www.goodreads.com/review/list_rss/12345?shelf=read',
  'https://www.goodreads.com/user/updates_rss/12345',
  'https://www.goodreads.com/review/list_rss/12345?key=abc123&shelf=read',
  'https://www.goodreads.com/review/list_rss/12345?key=abc123',
  'https://www.goodreads.com/user/updates_rss/12345?key=abc123',
]

const feedLeftAloneUrls = [
  'http://goodreads.com/review/list/1-alice-smith',
  'https://example.com/review/list_rss/12345',
]

const pageCases: Array<PageCase> = [
  [
    'https://www.goodreads.com/user/show/12345-alice',
    'user',
    { userId: '12345', slug: 'alice', scheme: 'https', host: 'www.goodreads.com' },
  ],
  [
    'https://goodreads.com/user/show/12345',
    'user',
    { userId: '12345', scheme: 'https', host: 'goodreads.com' },
  ],
  [
    'https://www.goodreads.com/user/show/12345-alice-b/friends',
    'user',
    { userId: '12345', slug: 'alice-b', scheme: 'https', host: 'www.goodreads.com' },
  ],
  [
    'https://www.goodreads.com/review/list/12345-alice',
    'reviews',
    { userId: '12345', slug: 'alice', scheme: 'https', host: 'www.goodreads.com' },
  ],
  [
    'https://www.goodreads.com/review/list/12345-alice?shelf=read&page=2',
    'reviews',
    { userId: '12345', slug: 'alice', shelf: 'read', scheme: 'https', host: 'www.goodreads.com' },
  ],
  [
    'https://www.goodreads.com/review/list/12345?shelf=to-read',
    'reviews',
    { userId: '12345', shelf: 'to-read', scheme: 'https', host: 'www.goodreads.com' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.goodreads.com/',
  'https://www.goodreads.com/user/show/alice',
  'https://www.goodreads.com/book/show/12345-a-book',
  'https://example.com/user/show/12345-alice',
]

describe('goodreads', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = goodreads.feeds.readUrl(value)

      expect(goodreads.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a review list page', () => {
      const value = 'https://www.goodreads.com/review/list/1-alice-smith'

      expect(goodreads.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user page', () => {
      const value = 'https://www.goodreads.com/user/show/1-alice-smith'

      expect(goodreads.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a quotes feed', () => {
      const value = 'https://www.goodreads.com/quotes/list_rss/12345-alice'

      expect(goodreads.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a review list feed path without a user id', () => {
      const value = 'https://www.goodreads.com/review/list_rss'

      expect(goodreads.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below an updates feed', () => {
      const value = 'https://www.goodreads.com/user/updates_rss/12345/extra'

      expect(goodreads.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a review list feed path on another subdomain', () => {
      const value = 'https://help.goodreads.com/review/list_rss/12345'

      expect(goodreads.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a review list feed path on another host', () => {
      const value = 'https://example.com/review/list_rss/12345'

      expect(goodreads.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an invalid URL', () => {
      const value = 'not a url'

      expect(goodreads.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(goodreads.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a shelf', () => {
      const value = {
        userId: '12345',
        shelf: 'read',
      }
      const expected = 'https://www.goodreads.com/review/list_rss/12345?shelf=read'

      expect(goodreads.feeds.getFeedUrl('shelf', { values: value })).toBe(expected)
    })

    it('should encode a hash in a shelf', () => {
      const value = {
        userId: '12345',
        shelf: '#ALL#',
      }
      const expected = 'https://www.goodreads.com/review/list_rss/12345?shelf=%23ALL%23'

      expect(goodreads.feeds.getFeedUrl('shelf', { values: value })).toBe(expected)
    })

    it('should encode a space and an ampersand in a shelf', () => {
      const value = {
        userId: '12345',
        shelf: 'to read & keep',
      }
      const expected =
        'https://www.goodreads.com/review/list_rss/12345?shelf=to%20read%20%26%20keep'

      expect(goodreads.feeds.getFeedUrl('shelf', { values: value })).toBe(expected)
    })

    it('should return undefined for the shelf feed without a shelf', () => {
      const value = { userId: '12345' }

      expect(goodreads.feeds.getFeedUrl('shelf', { values: value })).toBeUndefined()
    })

    it('should return undefined for the shelf feed without a user id', () => {
      const value = { shelf: 'read' }

      expect(goodreads.feeds.getFeedUrl('shelf', { values: value })).toBeUndefined()
    })

    it('should build the reviews feed of a user', () => {
      const value = { userId: '12345' }
      const expected = 'https://www.goodreads.com/review/list_rss/12345'

      expect(goodreads.feeds.getFeedUrl('reviews', { values: value })).toBe(expected)
    })

    it('should return undefined for the reviews feed without a user id', () => {
      const value = {}

      expect(goodreads.feeds.getFeedUrl('reviews', { values: value })).toBeUndefined()
    })

    it('should build the updates feed of a user', () => {
      const value = { userId: '12345' }
      const expected = 'https://www.goodreads.com/user/updates_rss/12345'

      expect(goodreads.feeds.getFeedUrl('updates', { values: value })).toBe(expected)
    })

    it('should return undefined for the updates feed without a user id', () => {
      const value = {}

      expect(goodreads.feeds.getFeedUrl('updates', { values: value })).toBeUndefined()
    })

    it('should build the private feed of a shelf', () => {
      const value = {
        userId: '12345',
        key: 'abc123',
        shelf: 'read',
      }
      const expected = 'https://www.goodreads.com/review/list_rss/12345?key=abc123&shelf=read'

      expect(goodreads.feeds.getFeedUrl('private-shelf', { values: value })).toBe(expected)
    })

    it('should return undefined for the private shelf feed without a key', () => {
      const value = {
        userId: '12345',
        shelf: 'read',
      }

      expect(goodreads.feeds.getFeedUrl('private-shelf', { values: value })).toBeUndefined()
    })

    it('should build the private reviews feed of a user', () => {
      const value = {
        userId: '12345',
        key: 'abc123',
      }
      const expected = 'https://www.goodreads.com/review/list_rss/12345?key=abc123'

      expect(goodreads.feeds.getFeedUrl('private-reviews', { values: value })).toBe(expected)
    })

    it('should return undefined for the private reviews feed without a key', () => {
      const value = { userId: '12345' }

      expect(goodreads.feeds.getFeedUrl('private-reviews', { values: value })).toBeUndefined()
    })

    it('should build the private updates feed of a user', () => {
      const value = {
        userId: '12345',
        key: 'abc123',
      }
      const expected = 'https://www.goodreads.com/user/updates_rss/12345?key=abc123'

      expect(goodreads.feeds.getFeedUrl('private-updates', { values: value })).toBe(expected)
    })

    it('should return undefined for the private updates feed without a key', () => {
      const value = { userId: '12345' }

      expect(goodreads.feeds.getFeedUrl('private-updates', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a shelf with its hint', () => {
      const value = {
        userId: '12345',
        shelf: 'read',
      }
      const expected: FeedEntry = {
        uri: 'https://www.goodreads.com/review/list_rss/12345?shelf=read',
        hint: { key: 'goodreads:shelf' },
      }

      expect(goodreads.feeds.getFeedEntry('shelf', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = goodreads.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [goodreads])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = goodreads.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [goodreads])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [goodreads])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [goodreads])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = goodreads.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(goodreads.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://www.goodreads.com/User/show/12345-alice'
      const page = goodreads.pages.readUrl(value)

      expect(page?.key).toBe('user')
      expect(page?.isLenientMatch).toBe(true)
    })
  })

  describe('favicons', () => {
    it('should write a smaller avatar as the largest', () => {
      const value = 'https://images.gr-assets.com/users/1506617226p5/1.jpg'
      const expected = 'https://images.gr-assets.com/users/1506617226p8/1.jpg'

      expect(goodreads.favicons.getMainFaviconUrl(value)).toBe(expected)
    })

    it('should read the silhouette as a placeholder', () => {
      const value =
        'https://s.gr-assets.com/assets/nophoto/user/u_200x266-e183445fd1a1b5cc7075bb1cf7043306.png'
      const expected = 'placeholder'
      const key = goodreads.favicons.readUrl(value)?.key

      expect(key).toBe(expected)
    })
  })
})
