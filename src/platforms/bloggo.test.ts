import { describe, expect, it } from 'bun:test'
import { getMainFeedUrl } from '../utils/feeds.js'
import { bloggo } from './bloggo.js'
import type { EmbedMainUrlCase, FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectMainUrl, expectRead } from './cases.js'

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
  ['https://alice.bloggo.nu/feed/', 'blog', { scheme: 'https', host: 'alice.bloggo.nu' }],
  [
    'https://alice.bloggo.nu/min-forsta-resa/feed/',
    'post',
    { slug: 'min-forsta-resa', scheme: 'https', host: 'alice.bloggo.nu' },
  ],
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
]

const feedMainUrlCases: Array<FeedMainUrlCase> = []

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://bobchess.bloggo.nu/feed', 'http://bobchess.bloggo.nu/feed/'],
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://dave.bloggo.nu/feed/', 'https://dave.bloggo.nu/'],
  ['https://dave.bloggo.nu/about/feed/', 'https://dave.bloggo.nu/'],
]

describe('bloggo', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(bloggo, [value, expected], false)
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
        expectFeedHint(bloggo, [value, expected], true)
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
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(bloggo, [value, expected], false)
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
        expectMainFeedUrl(bloggo, [value, expected], true)
      })
    })
  })

  describe('pages', () => {
    it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
      expectMainUrl(bloggo.pages, [value, expected], false)
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://alice.bloggo.nu/About'
      const page = bloggo.pages.readUrl(value)

      expect(page?.key).toBe('blog')
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(bloggo.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(bloggo.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(bloggo.pages, [value, key, params], true)
      })
    })
  })
})
