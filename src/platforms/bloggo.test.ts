import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import { getMainFeedUrl } from '../utils/feeds.js'
import { bloggo } from './bloggo.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://dave.bloggo.nu/feed/', { key: 'bloggo:posts' }],
  ['https://dave.bloggo.nu/Vitsippan-ute-i-backarna-star-/feed/', { key: 'bloggo:post-comments' }],
  [
    'http://alicerike.bloggo.nu/M%C3%B6rkbladiga+fl%C3%A4der/feed/',
    { key: 'bloggo:post-comments' },
  ],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['http://bobchess.bloggo.nu/feed', { key: 'bloggo:posts' }],
  ['https://carol49.bloggo.nu/Atta-nyanser-av-gront-/feed', { key: 'bloggo:post-comments' }],
]

const feedMainUrls = [
  'https://dave.bloggo.nu/feed/',
  'https://dave.bloggo.nu/Vitsippan-ute-i-backarna-star-/feed/',
]

const feedLeftAloneUrls = [
  'https://dave.bloggo.nu/Vitsippan-ute-i-backarna-star-/',
  'https://example.com/feed/',
]

const pageCases: Array<PageCase> = [
  ['https://alice.bloggo.nu/', 'blog', { host: 'alice.bloggo.nu', scheme: 'https' }],
  [
    'https://alice.bloggo.nu/Min-forsta-resa',
    'post',
    { host: 'alice.bloggo.nu', slug: 'Min-forsta-resa', scheme: 'https' },
  ],
  ['https://alice.bloggo.nu/category/resa/', 'blog', { host: 'alice.bloggo.nu', scheme: 'https' }],
  ['https://alice.bloggo.nu/2024/01/', 'blog', { host: 'alice.bloggo.nu', scheme: 'https' }],
  ['http://alice.bloggo.nu/', 'blog', { host: 'alice.bloggo.nu', scheme: 'http' }],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://alice.bloggo.nu/Min-forsta-resa/',
    'post',
    { host: 'alice.bloggo.nu', slug: 'Min-forsta-resa', scheme: 'https' },
  ],
  ['https://alice.bloggo.nu/about/', 'blog', { host: 'alice.bloggo.nu', scheme: 'https' }],
]

const refusedPageValues: Array<string> = [
  'https://www.bloggo.nu/',
  'https://blog.alice.bloggo.nu/',
  'https://bloggo.nu/',
  'https://example.com/Min-forsta-resa/',
  'https://example.com/',
  'not-a-url',
]

const feedMainUrlCases: Array<FeedMainUrlCase> = []

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://bobchess.bloggo.nu/feed', 'http://bobchess.bloggo.nu/feed/'],
]

describe('bloggo', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = bloggo.feeds.readUrl(value)

      expect(bloggo.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a post page', () => {
      const value = 'https://dave.bloggo.nu/Vitsippan-ute-i-backarna-star-/'

      expect(bloggo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the blog home', () => {
      const value = 'https://dave.bloggo.nu/'

      expect(bloggo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed two segments deep', () => {
      const value = 'https://dave.bloggo.nu/arkiv/Vitsippan-ute-i-backarna-star-/feed/'

      expect(bloggo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value = 'https://www.bloggo.nu/feed/'

      expect(bloggo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex domain', () => {
      const value = 'https://bloggo.nu/feed/'

      expect(bloggo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.alice.bloggo.nu/feed/'

      expect(bloggo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a posts feed path on another host', () => {
      const value = 'https://example.com/feed/'

      expect(bloggo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a post comments feed path on another host', () => {
      const value = 'https://example.com/Min-forsta-resa/feed/'

      expect(bloggo.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(bloggo.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of the blog a post page is on', () => {
      const value = 'https://dave.bloggo.nu/Vitsippan-ute-i-backarna-star-/'
      const expected = 'https://dave.bloggo.nu/feed/'
      const pageFeeds = bloggo.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should keep the scheme of an http blog', () => {
      const value = 'http://dave.bloggo.nu/'
      const expected = 'http://dave.bloggo.nu/feed/'
      const pageFeeds = bloggo.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should build the comments feed of a post', () => {
      const value = 'https://dave.bloggo.nu/'
      const params = { slug: 'Vitsippan-ute-i-backarna-star-' }
      const expected = 'https://dave.bloggo.nu/Vitsippan-ute-i-backarna-star-/feed/'
      const pageFeeds = bloggo.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('post-comments', { values: params })).toBe(expected)
    })

    it('should encode a space and non-ASCII letters in the post slug', () => {
      const value = 'https://dave.bloggo.nu/'
      const params = { slug: 'Mörkbladiga fläder' }
      const expected = 'https://dave.bloggo.nu/M%C3%B6rkbladiga%20fl%C3%A4der/feed/'
      const pageFeeds = bloggo.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('post-comments', { values: params })).toBe(expected)
    })

    it('should return undefined for the post comments feed without a slug', () => {
      const value = 'https://dave.bloggo.nu/'
      const params = {}
      const pageFeeds = bloggo.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('post-comments', { values: params })).toBeUndefined()
    })

    it('should return undefined for the posts feed without a page', () => {
      expect(bloggo.feeds.getFeedUrl('posts')).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = bloggo.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [bloggo])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = bloggo.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [bloggo])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [bloggo])).toBeUndefined()
    })

    it('should drop www in front of a blog under http', () => {
      const value = 'http://www.dave.bloggo.nu/feed/'
      const expected = 'http://dave.bloggo.nu/feed/'

      expect(getMainFeedUrl(value, [bloggo])).toBe(expected)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [bloggo])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://alice.bloggo.nu/About'
      const page = bloggo.pages.readUrl(value)

      expect(page?.key).toBe('blog')
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = bloggo.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(bloggo.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = bloggo.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
