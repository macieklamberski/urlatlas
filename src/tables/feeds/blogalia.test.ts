import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase } from '../../platforms/cases.js'
import { expectFeedHint } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
import { blogalia } from './blogalia.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.blogalia.com/rdf.xml', { key: 'blogalia:posts', format: 'rdf' }],
  ['https://example.blogalia.com/rss20.xml', { key: 'blogalia:posts', format: 'rss' }],
  ['http://example.blogalia.com/rdf.xml', { key: 'blogalia:posts', format: 'rdf' }],
  ['http://example.blogalia.com/rss20.xml', { key: 'blogalia:posts', format: 'rss' }],
  ['https://www.blogalia.com/rdf.xml', { key: 'blogalia:posts', format: 'rdf' }],
  ['https://www.blogalia.com/rss20.xml', { key: 'blogalia:posts', format: 'rss' }],
]

describe('blogalia', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(blogalia, [value, expected], false)
    })

    it('should return undefined for a story page', () => {
      const value = 'https://example.blogalia.com/historias/12345'

      expect(blogalia.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the home page of a blog', () => {
      const value = 'https://example.blogalia.com/'

      expect(blogalia.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed file no row names', () => {
      const value = 'https://example.blogalia.com/atom.xml'

      expect(blogalia.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://blogalia.com/rdf.xml'

      expect(blogalia.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://example.beta.blogalia.com/rdf.xml'

      expect(blogalia.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/rdf.xml'

      expect(blogalia.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('forSite', () => {
    it('should build the rdf feed of the blog a story page is on', () => {
      const value = 'https://example.blogalia.com/historias/12345'
      const expected = 'https://example.blogalia.com/rdf.xml'
      const feedUrl = blogalia.forSite(value)?.getFeedUrl('posts', { format: 'rdf' })

      expect(feedUrl).toBe(expected)
    })

    it('should build the rss feed of the blog a story page is on', () => {
      const value = 'https://example.blogalia.com/historias/12345'
      const expected = 'https://example.blogalia.com/rss20.xml'
      const feedUrl = blogalia.forSite(value)?.getFeedUrl('posts', { format: 'rss' })

      expect(feedUrl).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.blogalia.com/'
      const expected = 'http://example.blogalia.com/rdf.xml'
      const feedUrl = blogalia.forSite(value)?.getFeedUrl('posts', { format: 'rdf' })

      expect(feedUrl).toBe(expected)
    })

    it('should build the feed of the blog on www', () => {
      const value = 'https://www.blogalia.com/'
      const expected = 'https://www.blogalia.com/rdf.xml'
      const feedUrl = blogalia.forSite(value)?.getFeedUrl('posts', { format: 'rdf' })

      expect(feedUrl).toBe(expected)
    })

    it('should return the rdf feed with its format in the hint', () => {
      const value = 'https://example.blogalia.com/'
      const expected: FeedEntry = {
        uri: 'https://example.blogalia.com/rdf.xml',
        hint: { key: 'blogalia:posts', format: 'rdf' },
      }
      const feed = blogalia.forSite(value)?.getFeedEntry('posts', { format: 'rdf' })

      expect(feed).toEqual(expected)
    })

    it('should return the rss feed with its format in the hint', () => {
      const value = 'https://example.blogalia.com/'
      const expected: FeedEntry = {
        uri: 'https://example.blogalia.com/rss20.xml',
        hint: { key: 'blogalia:posts', format: 'rss' },
      }
      const feed = blogalia.forSite(value)?.getFeedEntry('posts', { format: 'rss' })

      expect(feed).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should keep a feed over https', () => {
      const value = 'https://example.blogalia.com/rdf.xml'

      expect(blogalia.getMainFeedUrl(value)).toBe(value)
    })

    it('should keep a feed over http', () => {
      const value = 'http://example.blogalia.com/rss20.xml'

      expect(blogalia.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for a story page', () => {
      const value = 'https://example.blogalia.com/historias/12345'

      expect(blogalia.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
