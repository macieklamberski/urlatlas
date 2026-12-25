import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
import { fc2 } from './fc2.js'

type Fc2Key = Parameters<typeof fc2.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.blog.fc2.com/?xml', { key: 'fc2:posts' }],
  ['https://alice.blog.fc2.com/?xml=', { key: 'fc2:posts' }],
  ['http://alice.blog26.fc2.com/?xml=', { key: 'fc2:posts' }],
  ['https://alice.fc2.net/?xml', { key: 'fc2:posts' }],
  ['https://alice.blog.fc2.com/?xml&comment', { key: 'fc2:comments' }],
  ['https://alice.blog26.fc2.com/?comment=&xml=', { key: 'fc2:comments' }],
  ['https://alice.fc2.net/?xml&comment', { key: 'fc2:comments' }],
  ['https://alice.blog.fc2.com/?xml&trackback', { key: 'fc2:trackbacks' }],
  ['https://alice.fc2.net/?trackback&xml', { key: 'fc2:trackbacks' }],
  ['http://alice.blog26.fc2.com/?trackback=&xml=', { key: 'fc2:trackbacks' }],
  ['https://alice.blog.fc2.com/?xml&category=12', { key: 'fc2:category' }],
  ['http://alice.blog26.fc2.com/?category=12&xml', { key: 'fc2:category' }],
  ['https://alice.fc2.net/?xml&category=12', { key: 'fc2:category' }],
  ['https://alice.blog.fc2.com/?xml&utag=travel', { key: 'fc2:tag' }],
  ['https://alice.fc2.net/?utag=travel&xml', { key: 'fc2:tag' }],
  ['http://alice.blog26.fc2.com/?xml&utag=travel', { key: 'fc2:tag' }],
]

const feedBuildCases: Array<[Fc2Key, UrlValues, string]> = [
  ['posts', {}, 'https://alice.blog.fc2.com/?xml'],
  ['comments', {}, 'https://alice.blog.fc2.com/?xml&comment'],
  ['trackbacks', {}, 'https://alice.blog.fc2.com/?xml&trackback'],
  ['category', { category: '12' }, 'https://alice.blog.fc2.com/?xml&category=12'],
  ['tag', { tag: 'travel' }, 'https://alice.blog.fc2.com/?xml&utag=travel'],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://alice.blog.fc2.com/?xml=', 'https://alice.blog.fc2.com/?xml'],
  ['http://alice.blog26.fc2.com/?xml=', 'http://alice.blog26.fc2.com/?xml'],
  ['https://alice.blog26.fc2.com/?comment=&xml=', 'https://alice.blog26.fc2.com/?xml&comment'],
]

describe('fc2', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(fc2, [value, expected], false)
    })

    it('should return undefined for a post page', () => {
      const value = 'https://alice.blog.fc2.com/blog-entry-1.html'

      expect(fc2.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog home page', () => {
      const value = 'https://alice.blog.fc2.com/'

      expect(fc2.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a comment query without xml', () => {
      const value = 'https://alice.blog.fc2.com/?comment'

      expect(fc2.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed query on another path', () => {
      const value = 'https://alice.blog.fc2.com/index.php?xml'

      expect(fc2.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed query on another FC2 service', () => {
      const value = 'https://alice.web.fc2.com/?xml'

      expect(fc2.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed query on a dotted subdomain of a blog host', () => {
      const value = 'https://bob.alice.blog.fc2.com/?xml'

      expect(fc2.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed query on the blog farm host itself', () => {
      const value = 'https://blog.fc2.com/?xml'

      expect(fc2.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed query on the www host of the blog farm', () => {
      const value = 'https://www.blog.fc2.com/?xml'

      expect(fc2.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed query on fc2.net itself', () => {
      const value = 'https://fc2.net/?xml'

      expect(fc2.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed query on one label under fc2.com', () => {
      const value = 'https://alice.fc2.com/?xml'

      expect(fc2.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed query on another host', () => {
      const value = 'https://example.com/?xml'

      expect(fc2.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an invalid URL', () => {
      const value = 'not a url'

      expect(fc2.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a category feed of a category that is not digits', () => {
      const value = 'https://alice.blog.fc2.com/?xml&category=news'

      expect(fc2.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed of a blog', (key, value, expected) => {
      const pageFeeds = fc2.forSite('https://alice.blog.fc2.com/blog-entry-1.html')

      expect(pageFeeds?.getFeedUrl(key, { values: value })).toBe(expected)
    })

    it('should keep the http scheme of a numbered blog host', () => {
      const value = 'http://alice.blog26.fc2.com/'
      const expected = 'http://alice.blog26.fc2.com/?xml'
      const pageFeeds = fc2.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should build the feed on an fc2.net host', () => {
      const value = 'https://alice.fc2.net/'
      const expected = 'https://alice.fc2.net/?xml&comment'
      const pageFeeds = fc2.forSite(value)

      expect(pageFeeds?.getFeedUrl('comments')).toBe(expected)
    })

    it('should encode a space and an & in a tag', () => {
      const value = { tag: 'black cats&dogs' }
      const expected = 'https://alice.blog.fc2.com/?xml&utag=black%20cats%26dogs'
      const pageFeeds = fc2.forSite('https://alice.blog.fc2.com/')

      expect(pageFeeds?.getFeedUrl('tag', { values: value })).toBe(expected)
    })

    it('should return undefined for the category feed of a category that is not digits', () => {
      const value = { category: 'news' }
      const pageFeeds = fc2.forSite('https://alice.blog.fc2.com/')

      expect(pageFeeds?.getFeedUrl('category', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the category feed of a blog with its hint', () => {
      const value = { category: '12' }
      const expected: FeedEntry = {
        uri: 'https://alice.blog.fc2.com/?xml&category=12',
        hint: { key: 'fc2:category' },
      }
      const pageFeeds = fc2.forSite('https://alice.blog.fc2.com/blog-category-12.html')

      expect(pageFeeds?.getFeedEntry('category', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(fc2, [value, expected], false)
    })

    it('should keep a posts feed already on its main URL', () => {
      const value = 'https://alice.blog.fc2.com/?xml'

      expect(fc2.getMainFeedUrl(value)).toBe(value)
    })

    it('should keep a posts feed over http, which is no alias of https', () => {
      const value = 'http://alice.blog26.fc2.com/?xml'

      expect(fc2.getMainFeedUrl(value)).toBe(value)
    })

    it('should keep a trackbacks feed already on its main URL', () => {
      const value = 'https://alice.fc2.net/?xml&trackback'

      expect(fc2.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for a post page', () => {
      const value = 'https://alice.blog.fc2.com/blog-entry-1.html'

      expect(fc2.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a feed query on another host', () => {
      const value = 'https://example.com/?xml'

      expect(fc2.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a category feed of a category that is not digits', () => {
      const value = 'https://alice.blog.fc2.com/?xml=&category=news'

      expect(fc2.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
