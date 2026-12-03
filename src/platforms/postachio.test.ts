import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { postachio } from './postachio.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.postach.io/feed.xml', { key: 'postachio:posts' }],
  ['http://alice.postach.io/feed.xml', { key: 'postachio:posts' }],
  ['https://alice.postach.io/feed', { key: 'postachio:posts' }],
  ['http://alice.postach.io/feed', { key: 'postachio:posts' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://alice.postach.io/feed', 'https://alice.postach.io/feed.xml'],
  ['http://alice.postach.io/feed', 'http://alice.postach.io/feed.xml'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://alice.postach.io/feed/', 'https://alice.postach.io/feed.xml'],
]

const pageCases: Array<PageCase> = [
  [
    'https://alice.postach.io/',
    'site',
    { subdomain: 'alice', domain: 'postach.io', scheme: 'https' },
  ],
  [
    'https://alice.postach.io/2024/01/post',
    'site',
    { subdomain: 'alice', domain: 'postach.io', scheme: 'https' },
  ],
  [
    'http://alice.postach.io/',
    'site',
    { subdomain: 'alice', domain: 'postach.io', scheme: 'http' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.alice.postach.io/',
  'https://postach.io/',
  'https://www.postach.io/',
  'https://a.b.postach.io/',
  'https://example.com/',
  'not-a-url',
]

describe('postachio', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = postachio.feeds.readUrl(value)

      expect(postachio.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a site page', () => {
      const value = 'https://alice.postach.io/'

      expect(postachio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a post page', () => {
      const value = 'https://alice.postach.io/post/some-post'

      expect(postachio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another feed path', () => {
      const value = 'https://alice.postach.io/rss'

      expect(postachio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.alice.postach.io/feed.xml'

      expect(postachio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://postach.io/feed.xml'

      expect(postachio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value = 'https://www.postach.io/feed.xml'

      expect(postachio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/feed.xml'

      expect(postachio.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of a site', () => {
      const value = 'https://alice.postach.io/post/some-post'
      const expected = 'https://alice.postach.io/feed.xml'
      const pageFeeds = postachio.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should keep the scheme of an http site', () => {
      const value = 'http://alice.postach.io/'
      const expected = 'http://alice.postach.io/feed.xml'
      const pageFeeds = postachio.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should return undefined without the page of a site', () => {
      const value = 'posts'

      expect(postachio.feeds.getFeedUrl(value)).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the posts feed of a site with its hint', () => {
      const value = 'https://alice.postach.io/'
      const expected: FeedEntry = {
        uri: 'https://alice.postach.io/feed.xml',
        hint: { key: 'postachio:posts' },
      }
      const pageFeeds = postachio.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('posts')).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the posts feed under feed.xml and under feed', () => {
      const value = 'https://alice.postach.io/'
      const expected: FeedSpellings = {
        uri: ['https://alice.postach.io/feed.xml', 'https://alice.postach.io/feed'],
        hint: { key: 'postachio:posts' },
      }
      const pageFeeds = postachio.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('posts')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = postachio.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [postachio])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a posts feed already on its main URL', () => {
      const value = 'https://alice.postach.io/feed.xml'

      expect(getMainFeedUrl(value, [postachio])).toBe(value)
    })

    it('should keep a posts feed over http', () => {
      const value = 'http://alice.postach.io/feed.xml'

      expect(getMainFeedUrl(value, [postachio])).toBe(value)
    })

    it('should return undefined for the extensionless path on another host', () => {
      const value = 'https://example.com/feed'

      expect(getMainFeedUrl(value, [postachio])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [postachio])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = postachio.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(postachio.pages.readUrl(value)).toBeUndefined()
    })
  })
})
