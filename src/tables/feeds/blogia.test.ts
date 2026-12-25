import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase } from '../../platforms/cases.js'
import { expectFeedHint } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
import { blogia } from './blogia.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.blogia.com/feed.xml', { key: 'blogia:posts' }],
  ['http://alice.blogia.com/feed.xml', { key: 'blogia:posts' }],
  ['https://alice.blogia.com/comentarios.xml', { key: 'blogia:comments' }],
  ['http://alice.blogia.com/comentarios.xml', { key: 'blogia:comments' }],
]

describe('blogia', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(blogia, [value, expected], false)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://alice.blogia.com/temas/reflexiones/'

      expect(blogia.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the home page of a blog', () => {
      const value = 'https://alice.blogia.com/'

      expect(blogia.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed file no row names', () => {
      const value = 'https://alice.blogia.com/rss.xml'

      expect(blogia.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.alice.blogia.com/feed.xml'

      expect(blogia.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://blogia.com/feed.xml'

      expect(blogia.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on www', () => {
      const value = 'https://www.blogia.com/feed.xml'

      expect(blogia.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/feed.xml'

      expect(blogia.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('forSite', () => {
    it('should build the posts feed of the blog a page is on', () => {
      const value = 'https://alice.blogia.com/temas/reflexiones/'
      const expected = 'https://alice.blogia.com/feed.xml'
      const feedUrl = blogia.forSite(value)?.getFeedUrl('posts')

      expect(feedUrl).toBe(expected)
    })

    it('should build the comments feed of the blog a page is on', () => {
      const value = 'https://alice.blogia.com/temas/reflexiones/'
      const expected = 'https://alice.blogia.com/comentarios.xml'
      const feedUrl = blogia.forSite(value)?.getFeedUrl('comments')

      expect(feedUrl).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://alice.blogia.com/'
      const expected = 'http://alice.blogia.com/feed.xml'
      const feedUrl = blogia.forSite(value)?.getFeedUrl('posts')

      expect(feedUrl).toBe(expected)
    })

    it('should return the posts feed with its hint', () => {
      const value = 'https://alice.blogia.com/'
      const expected: FeedEntry = {
        uri: 'https://alice.blogia.com/feed.xml',
        hint: { key: 'blogia:posts' },
      }
      const feed = blogia.forSite(value)?.getFeedEntry('posts')

      expect(feed).toEqual(expected)
    })

    it('should return the comments feed with its hint', () => {
      const value = 'https://alice.blogia.com/'
      const expected: FeedEntry = {
        uri: 'https://alice.blogia.com/comentarios.xml',
        hint: { key: 'blogia:comments' },
      }
      const feed = blogia.forSite(value)?.getFeedEntry('comments')

      expect(feed).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should keep a posts feed over https', () => {
      const value = 'https://alice.blogia.com/feed.xml'

      expect(blogia.getMainFeedUrl(value)).toBe(value)
    })

    it('should keep a posts feed over http', () => {
      const value = 'http://alice.blogia.com/feed.xml'

      expect(blogia.getMainFeedUrl(value)).toBe(value)
    })

    it('should keep a comments feed over http', () => {
      const value = 'http://alice.blogia.com/comentarios.xml'

      expect(blogia.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://alice.blogia.com/temas/reflexiones/'

      expect(blogia.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
