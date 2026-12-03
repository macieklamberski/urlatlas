import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { blogia } from './blogia.js'
import type { FeedClaimCase, PageCase } from './cases.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.blogia.com/feed.xml', { key: 'blogia:posts' }],
  ['http://alice.blogia.com/feed.xml', { key: 'blogia:posts' }],
  ['https://alice.blogia.com/comentarios.xml', { key: 'blogia:comments' }],
  ['http://alice.blogia.com/comentarios.xml', { key: 'blogia:comments' }],
]

const pageCases: Array<PageCase> = [
  ['https://alice.blogia.com/', 'blog', { blog: 'alice', domain: 'blogia.com', scheme: 'https' }],
  [
    'https://alice.blogia.com/2020/042201-el-techo-.php',
    'blog',
    { blog: 'alice', domain: 'blogia.com', scheme: 'https' },
  ],
  [
    'http://alice.blogia.com/temas/reflexiones/',
    'blog',
    { blog: 'alice', domain: 'blogia.com', scheme: 'http' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.alice.blogia.com/',
  'https://blogia.com/',
  'https://www.blogia.com/',
  'https://example.com/',
  'not-a-url',
]

describe('blogia', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = blogia.feeds.readUrl(value)

      expect(blogia.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://alice.blogia.com/temas/reflexiones/'

      expect(blogia.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the home page of a blog', () => {
      const value = 'https://alice.blogia.com/'

      expect(blogia.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed file no row names', () => {
      const value = 'https://alice.blogia.com/rss.xml'

      expect(blogia.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.alice.blogia.com/feed.xml'

      expect(blogia.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://blogia.com/feed.xml'

      expect(blogia.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on www', () => {
      const value = 'https://www.blogia.com/feed.xml'

      expect(blogia.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/feed.xml'

      expect(blogia.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should return undefined for the posts feed without a page', () => {
      expect(blogia.feeds.getFeedUrl('posts')).toBeUndefined()
    })

    it('should return undefined for the comments feed without a page', () => {
      expect(blogia.feeds.getFeedUrl('comments')).toBeUndefined()
    })
  })

  describe('forSite', () => {
    it('should build the posts feed of the blog a page is on', () => {
      const value = 'https://alice.blogia.com/temas/reflexiones/'
      const expected = 'https://alice.blogia.com/feed.xml'
      const feedUrl = blogia.feeds.forSite(value)?.getFeedUrl('posts')

      expect(feedUrl).toBe(expected)
    })

    it('should build the comments feed of the blog a page is on', () => {
      const value = 'https://alice.blogia.com/temas/reflexiones/'
      const expected = 'https://alice.blogia.com/comentarios.xml'
      const feedUrl = blogia.feeds.forSite(value)?.getFeedUrl('comments')

      expect(feedUrl).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://alice.blogia.com/'
      const expected = 'http://alice.blogia.com/feed.xml'
      const feedUrl = blogia.feeds.forSite(value)?.getFeedUrl('posts')

      expect(feedUrl).toBe(expected)
    })

    it('should return the posts feed with its hint', () => {
      const value = 'https://alice.blogia.com/'
      const expected: FeedEntry = {
        uri: 'https://alice.blogia.com/feed.xml',
        hint: { key: 'blogia:posts' },
      }
      const feed = blogia.feeds.forSite(value)?.getFeedEntry('posts')

      expect(feed).toEqual(expected)
    })

    it('should return the comments feed with its hint', () => {
      const value = 'https://alice.blogia.com/'
      const expected: FeedEntry = {
        uri: 'https://alice.blogia.com/comentarios.xml',
        hint: { key: 'blogia:comments' },
      }
      const feed = blogia.feeds.forSite(value)?.getFeedEntry('comments')

      expect(feed).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should keep a posts feed over https', () => {
      const value = 'https://alice.blogia.com/feed.xml'

      expect(getMainFeedUrl(value, [blogia])).toBe(value)
    })

    it('should keep a posts feed over http', () => {
      const value = 'http://alice.blogia.com/feed.xml'

      expect(getMainFeedUrl(value, [blogia])).toBe(value)
    })

    it('should keep a comments feed over http', () => {
      const value = 'http://alice.blogia.com/comentarios.xml'

      expect(getMainFeedUrl(value, [blogia])).toBe(value)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://alice.blogia.com/temas/reflexiones/'

      expect(getMainFeedUrl(value, [blogia])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = blogia.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(blogia.pages.readUrl(value)).toBeUndefined()
    })
  })
})
