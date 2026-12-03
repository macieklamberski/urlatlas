import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { pinboard } from './pinboard.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://feeds.pinboard.in/rss/u:alice/', { key: 'pinboard:bookmarks' }],
  ['http://feeds.pinboard.in/rss/u:alice/', { key: 'pinboard:bookmarks' }],
  ['https://feeds.pinboard.in/rss/secret:abc123/u:alice/', { key: 'pinboard:private-bookmarks' }],
  ['https://feeds.pinboard.in/rss/recent/', { key: 'pinboard:recent' }],
  ['https://feeds.pinboard.in/rss/popular/', { key: 'pinboard:popular' }],
  ['https://feeds.pinboard.in/rss/u:alice/from:twitter/', { key: 'pinboard:source' }],
  [
    'https://feeds.pinboard.in/rss/u:alice/t:programming/t:rust/from:twitter/',
    { key: 'pinboard:source' },
  ],
  ['https://feeds.pinboard.in/rss/u:alice/t:programming/', { key: 'pinboard:user-tag' }],
  ['http://feeds.pinboard.in/rss/u:alice/t:programming/', { key: 'pinboard:user-tag' }],
  [
    'https://feeds.pinboard.in/rss/u:alice/t:programming/t:rust/t:async/',
    { key: 'pinboard:user-tag' },
  ],
  ['https://feeds.pinboard.in/rss/u:alice/t:via:shortcuts/', { key: 'pinboard:user-tag' }],
  ['https://feeds.pinboard.in/rss/u:alice/t:rust%252fasync/', { key: 'pinboard:user-tag' }],
  [
    'https://feeds.pinboard.in/rss/secret:abc123/u:alice/t:programming/t:rust/',
    { key: 'pinboard:private-tag' },
  ],
  ['https://feeds.pinboard.in/rss/t:programming/', { key: 'pinboard:tag' }],
  ['https://feeds.pinboard.in/rss/t:programming/t:rust/', { key: 'pinboard:tag' }],
  ['https://feeds.pinboard.in/rss/secret:abc123/u:alice/network/', { key: 'pinboard:network' }],
  ['https://feeds.pinboard.in/rss/secret:abc123/u:alice/starred/', { key: 'pinboard:starred' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://feeds.pinboard.in/rss/u:alice', { key: 'pinboard:bookmarks' }],
  ['https://feeds.pinboard.in/rss/secret:abc123/u:alice', { key: 'pinboard:private-bookmarks' }],
  ['https://feeds.pinboard.in/rss/popular', { key: 'pinboard:popular' }],
  ['https://feeds.pinboard.in/rss/u:alice/from:twitter', { key: 'pinboard:source' }],
  ['http://feeds.pinboard.in/rss/u:alice/from:twitter', { key: 'pinboard:source' }],
  ['https://feeds.pinboard.in/rss/u:alice/t:programming/from:twitter', { key: 'pinboard:source' }],
  ['https://feeds.pinboard.in/rss/u:alice/t:programming', { key: 'pinboard:user-tag' }],
  ['https://feeds.pinboard.in/rss/u:alice/t:programming?count=4', { key: 'pinboard:user-tag' }],
  [
    'https://feeds.pinboard.in/rss/secret:abc123/u:alice/t:programming',
    { key: 'pinboard:private-tag' },
  ],
  ['https://feeds.pinboard.in/rss/secret:abc123/u:alice/network', { key: 'pinboard:network' }],
  ['https://feeds.pinboard.in/rss/secret:abc123/u:alice/starred', { key: 'pinboard:starred' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://feeds.pinboard.in/rss/u:alice/', 'https://feeds.pinboard.in/rss/u:alice/'],
  [
    'http://feeds.pinboard.in/rss/u:alice/t:programming/',
    'https://feeds.pinboard.in/rss/u:alice/t:programming/',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://feeds.pinboard.in/rss/u:alice', 'https://feeds.pinboard.in/rss/u:alice/'],
  [
    'https://feeds.pinboard.in/rss/u:alice/t:programming/t:rust/from:twitter',
    'https://feeds.pinboard.in/rss/u:alice/t:programming/t:rust/from:twitter/',
  ],
]

const pageCases: Array<PageCase> = [
  ['https://pinboard.in/u:alice/', 'user', { username: 'alice' }],
  ['https://pinboard.in/u:alice/before:123/', 'user', { username: 'alice' }],
  ['https://pinboard.in/t:js/t:css', 'tag', { tags: ['t:js', 't:css'] }],
  ['https://pinboard.in/recent', 'recent', {}],
  ['https://pinboard.in/popular/', 'popular', {}],
  ['https://pinboard.in/', 'popular', {}],
  ['https://pinboard.in/t:js/popular/', 'popular', {}],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.pinboard.in/u:alice', 'user', { username: 'alice' }],
  ['https://pinboard.in/u:alice/t:js/', 'user-tag', { username: 'alice', tags: ['t:js'] }],
  [
    'https://pinboard.in/u:alice/t:js/t:css/',
    'user-tag',
    { username: 'alice', tags: ['t:js', 't:css'] },
  ],
  ['https://pinboard.in/u:alice/t:c%2B%2B/', 'user-tag', { username: 'alice', tags: ['t:c++'] }],
  ['https://pinboard.in/u:alice/from:twitter/', 'source', { username: 'alice', source: 'twitter' }],
  [
    'https://pinboard.in/u:alice/t:js/from:twitter/',
    'source',
    { username: 'alice', tags: ['t:js'], source: 'twitter' },
  ],
  ['https://pinboard.in/t:js/', 'tag', { tags: ['t:js'] }],
  ['https://pinboard.in/recent/', 'recent', {}],
]

const refusedPageValues: Array<string> = ['https://example.com/u:alice/', 'not-a-url']

describe('pinboard', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = pinboard.feeds.readUrl(value)

      expect(pinboard.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a user page', () => {
      const value = 'https://pinboard.in/u:alice/'

      expect(pinboard.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user tag page', () => {
      const value = 'https://pinboard.in/u:alice/t:programming/'

      expect(pinboard.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the page host', () => {
      const value = 'https://pinboard.in/rss/u:alice/'

      expect(pinboard.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a private feed without a user', () => {
      const value = 'https://feeds.pinboard.in/rss/secret:abc123/t:programming/'

      expect(pinboard.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user path outside /rss', () => {
      const value = 'https://feeds.pinboard.in/json/u:alice/'

      expect(pinboard.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag feed path on another host', () => {
      const value = 'https://example.com/rss/u:alice/t:programming/'

      expect(pinboard.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path in uppercase', () => {
      const value = 'https://feeds.pinboard.in/RSS/U:alice/T:programming/'

      expect(pinboard.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a segment without the tag prefix after a tag', () => {
      const value = 'https://feeds.pinboard.in/rss/u:alice/t:programming/rust/'

      expect(pinboard.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an invalid URL', () => {
      const value = 'not a url'

      expect(pinboard.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(pinboard.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the bookmarks feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://feeds.pinboard.in/rss/u:alice/'

      expect(pinboard.feeds.getFeedUrl('bookmarks', { values: value })).toBe(expected)
    })

    it('should keep the case of a username', () => {
      const value = { username: 'Alice' }
      const expected = 'https://feeds.pinboard.in/rss/u:Alice/'

      expect(pinboard.feeds.getFeedUrl('bookmarks', { values: value })).toBe(expected)
    })

    it('should return undefined for the bookmarks feed without a username', () => {
      const value = {}

      expect(pinboard.feeds.getFeedUrl('bookmarks', { values: value })).toBeUndefined()
    })

    it('should build the recent feed', () => {
      const expected = 'https://feeds.pinboard.in/rss/recent/'

      expect(pinboard.feeds.getFeedUrl('recent')).toBe(expected)
    })

    it('should build the popular feed', () => {
      const expected = 'https://feeds.pinboard.in/rss/popular/'

      expect(pinboard.feeds.getFeedUrl('popular')).toBe(expected)
    })

    it('should build the source feed of a user', () => {
      const value = {
        username: 'alice',
        source: 'twitter',
      }
      const expected = 'https://feeds.pinboard.in/rss/u:alice/from:twitter/'

      expect(pinboard.feeds.getFeedUrl('source', { values: value })).toBe(expected)
    })

    it('should build the source feed of a user with several tags', () => {
      const value = {
        username: 'alice',
        tags: ['t:rss', 't:atom'],
        source: 'twitter',
      }
      const expected = 'https://feeds.pinboard.in/rss/u:alice/t:rss/t:atom/from:twitter/'

      expect(pinboard.feeds.getFeedUrl('source', { values: value })).toBe(expected)
    })

    it('should build the source feed without tags for an empty tags list', () => {
      const value = {
        username: 'alice',
        tags: [],
        source: 'twitter',
      }
      const expected = 'https://feeds.pinboard.in/rss/u:alice/from:twitter/'

      expect(pinboard.feeds.getFeedUrl('source', { values: value })).toBe(expected)
    })

    it('should build the tag feed of a user', () => {
      const value = {
        username: 'alice',
        tags: ['t:Programming'],
      }
      const expected = 'https://feeds.pinboard.in/rss/u:alice/t:Programming/'

      expect(pinboard.feeds.getFeedUrl('user-tag', { values: value })).toBe(expected)
    })

    it('should build the tag feed of a user with several tags', () => {
      const value = {
        username: 'alice',
        tags: ['t:programming', 't:rust'],
      }
      const expected = 'https://feeds.pinboard.in/rss/u:alice/t:programming/t:rust/'

      expect(pinboard.feeds.getFeedUrl('user-tag', { values: value })).toBe(expected)
    })

    it('should encode a space in a tag', () => {
      const value = {
        username: 'alice',
        tags: ['t:c sharp'],
      }
      const expected = 'https://feeds.pinboard.in/rss/u:alice/t:c%20sharp/'

      expect(pinboard.feeds.getFeedUrl('user-tag', { values: value })).toBe(expected)
    })

    it('should return undefined for a tag without its prefix', () => {
      const value = {
        username: 'alice',
        tags: ['programming'],
      }

      expect(pinboard.feeds.getFeedUrl('user-tag', { values: value })).toBeUndefined()
    })

    it('should return undefined for the tag feed of a user without tags', () => {
      const value = { username: 'alice' }

      expect(pinboard.feeds.getFeedUrl('user-tag', { values: value })).toBeUndefined()
    })

    it('should build the site-wide tag feed', () => {
      const value = { tags: ['t:programming'] }
      const expected = 'https://feeds.pinboard.in/rss/t:programming/'

      expect(pinboard.feeds.getFeedUrl('tag', { values: value })).toBe(expected)
    })

    it('should build the site-wide tag feed of several tags', () => {
      const value = { tags: ['t:programming', 't:rust'] }
      const expected = 'https://feeds.pinboard.in/rss/t:programming/t:rust/'

      expect(pinboard.feeds.getFeedUrl('tag', { values: value })).toBe(expected)
    })
  })

  describe('readUrl', () => {
    it('should read the tags of a source feed with their prefix', () => {
      const value = 'https://feeds.pinboard.in/rss/u:alice/t:js/t:css/from:twitter/'
      const expected = {
        username: 'alice',
        tags: ['t:js', 't:css'],
        source: 'twitter',
      }
      const feed = pinboard.feeds.readUrl(value)

      expect(feed?.values).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = pinboard.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [pinboard])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a feed already on its main URL', () => {
      const value = 'https://feeds.pinboard.in/rss/u:alice/'

      expect(getMainFeedUrl(value, [pinboard])).toBe(value)
    })

    it('should return undefined for a user page', () => {
      const value = 'http://pinboard.in/u:alice/'

      expect(getMainFeedUrl(value, [pinboard])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [pinboard])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = pinboard.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(pinboard.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://www.pinboard.in/U:alice'
      const page = pinboard.pages.readUrl(value)

      expect(page?.key).toBe('user')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = pinboard.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
