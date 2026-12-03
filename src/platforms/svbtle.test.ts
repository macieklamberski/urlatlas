import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { svbtle } from './svbtle.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.svbtle.com/feed', { key: 'svbtle:posts' }],
  ['http://alice.svbtle.com/feed', { key: 'svbtle:posts' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.svbtle.com/feed/', { key: 'svbtle:posts' }],
  ['http://alice.svbtle.com/feed/', { key: 'svbtle:posts' }],
]

const feedMainUrls = ['https://alice.svbtle.com/feed', 'http://alice.svbtle.com/feed']

const feedMainUrlCases: Array<FeedMainUrlCase> = []

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://alice.svbtle.com/feed/', 'https://alice.svbtle.com/feed'],
  ['http://alice.svbtle.com/feed/', 'http://alice.svbtle.com/feed'],
]

const feedLeftAloneUrls = ['https://alice.svbtle.com/a-post', 'http://example.com/feed']

const pageCases: Array<PageCase> = [['https://svbtle.com/', 'platform', {}]]

const edgePageCases: Array<PageCase> = [['https://www.svbtle.com/about', 'platform', {}]]

const refusedPageValues: Array<string> = [
  'https://alice.svbtle.com/',
  'https://example.com/',
  'not-a-url',
]

describe('svbtle', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = svbtle.feeds.readUrl(value)

      expect(svbtle.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://alice.svbtle.com/a-post'

      expect(svbtle.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below the feed', () => {
      const value = 'https://alice.svbtle.com/feed/extra'

      expect(svbtle.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on the apex', () => {
      const value = 'https://svbtle.com/feed'

      expect(svbtle.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on the www host', () => {
      const value = 'https://www.svbtle.com/feed'

      expect(svbtle.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.alice.svbtle.com/feed'

      expect(svbtle.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://example.com/feed'

      expect(svbtle.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(svbtle.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of the blog a post is on', () => {
      const value = 'https://alice.svbtle.com/a-post'
      const expected = 'https://alice.svbtle.com/feed'
      const pageFeeds = svbtle.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should keep the scheme of an http blog', () => {
      const value = 'http://alice.svbtle.com/'
      const expected = 'http://alice.svbtle.com/feed'
      const pageFeeds = svbtle.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should build the posts feed of a blog on a custom domain', () => {
      const value = 'https://example.com/a-post'
      const expected = 'https://example.com/feed'
      const pageFeeds = svbtle.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should return undefined without the page of a blog', () => {
      const value = 'posts'

      expect(svbtle.feeds.getFeedUrl(value)).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the posts feed of a blog with its hint', () => {
      const value = 'https://alice.svbtle.com/'
      const expected: FeedEntry = {
        uri: 'https://alice.svbtle.com/feed',
        hint: { key: 'svbtle:posts' },
      }
      const pageFeeds = svbtle.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('posts')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = svbtle.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [svbtle])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [svbtle])).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = svbtle.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [svbtle])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [svbtle])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = svbtle.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(svbtle.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = svbtle.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
