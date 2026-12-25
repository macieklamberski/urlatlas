import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { eklablog } from './eklablog.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.eklablog.com/rss', { key: 'eklablog:posts' }],
  ['http://alice.eklablog.com/rss', { key: 'eklablog:posts' }],
  ['https://alice.eklablog.com/rss/comments', { key: 'eklablog:comments' }],
  ['http://alice.eklablog.com/rss/comments', { key: 'eklablog:comments' }],
  ['https://alice.shonenblog.com/rss', { key: 'eklablog:posts' }],
  ['https://alice.shonenblog.com/rss/comments', { key: 'eklablog:comments' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.eklablog.com/rss/', { key: 'eklablog:posts' }],
]

const feedMainUrls = ['http://alice.eklablog.com/rss']

const feedMainUrlCases: Array<FeedMainUrlCase> = []

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://alice.eklablog.com/rss/', 'https://alice.eklablog.com/rss'],
]

const feedLeftAloneUrls = [
  'https://alice.kazeo.com/rss',
  'https://alice.eklablog.com/critique-en-serie-a129920826',
]

describe('eklablog', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(eklablog, [value, expected], false)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://alice.eklablog.com/critique-en-serie-a129920826'

      expect(eklablog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another path below the posts feed', () => {
      const value = 'https://alice.eklablog.com/rss/articles'

      expect(eklablog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on an Eklablog domain off the list', () => {
      const value = 'https://alice.kazeo.com/rss'

      expect(eklablog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://eklablog.com/rss'

      expect(eklablog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value = 'https://www.eklablog.com/rss'

      expect(eklablog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.alice.eklablog.com/rss'

      expect(eklablog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://www.example.com/rss'

      expect(eklablog.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(eklablog, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of the blog a page is on', () => {
      const value = 'https://alice.eklablog.com/critique-en-serie-a129920826'
      const expected = 'https://alice.eklablog.com/rss'
      const pageFeeds = eklablog.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should build the comments feed of the blog a page is on', () => {
      const value = 'https://alice.eklablog.com/'
      const expected = 'https://alice.eklablog.com/rss/comments'
      const pageFeeds = eklablog.forSite(value)

      expect(pageFeeds?.getFeedUrl('comments')).toBe(expected)
    })

    it('should keep the scheme of an http blog', () => {
      const value = 'http://alice.eklablog.com/'
      const expected = 'http://alice.eklablog.com/rss'
      const pageFeeds = eklablog.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should build the posts feed of a blog on an Eklablog domain off the list', () => {
      const value = 'https://alice.kazeo.com/critique-en-serie-a129920826'
      const expected = 'https://alice.kazeo.com/rss'
      const pageFeeds = eklablog.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should build the comments feed of a blog on an Eklablog domain off the list', () => {
      const value = 'https://alice.kazeo.com/'
      const expected = 'https://alice.kazeo.com/rss/comments'
      const pageFeeds = eklablog.forSite(value)

      expect(pageFeeds?.getFeedUrl('comments')).toBe(expected)
    })

    it('should build the posts feed of a blog on a custom domain', () => {
      const value = 'https://www.example.com/'
      const expected = 'https://www.example.com/rss'
      const pageFeeds = eklablog.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(eklablog, [value, value], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(eklablog.getMainFeedUrl(value)).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(eklablog, [value, expected], false)
    })

    it('should drop www in front of a blog under http', () => {
      const value = 'http://www.alice.eklablog.com/rss'
      const expected = 'http://alice.eklablog.com/rss'

      expect(eklablog.getMainFeedUrl(value)).toBe(expected)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(eklablog, [value, expected], true)
      })
    })
  })
})
