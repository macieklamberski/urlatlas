import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedHint, UrlParams } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { fc2 } from './fc2.js'

type Fc2Key = Parameters<typeof fc2.feeds.getFeedUrl>[0]

const claimedCases: Array<[string, FeedHint]> = [
  ['https://alice.blog.fc2.com/?xml', { key: 'fc2:posts' }],
  ['https://alice.blog.fc2.com/?xml=', { key: 'fc2:posts' }],
  ['http://alice.blog26.fc2.com/?xml=', { key: 'fc2:posts' }],
  ['https://alice.fc2.net/?xml', { key: 'fc2:posts' }],
  ['https://alice.blog.fc2.com/?xml&comment', { key: 'fc2:comments' }],
  ['https://alice.blog26.fc2.com/?comment=&xml=', { key: 'fc2:comments' }],
  ['https://alice.fc2.net/?comment&xml', { key: 'fc2:comments' }],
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

const buildCases: Array<[Fc2Key, UrlParams, string]> = [
  ['posts', {}, 'https://alice.blog.fc2.com/?xml'],
  ['comments', {}, 'https://alice.blog.fc2.com/?comment&xml'],
  ['trackbacks', {}, 'https://alice.blog.fc2.com/?trackback&xml'],
  ['category', { category: '12' }, 'https://alice.blog.fc2.com/?category=12&xml'],
  ['tag', { tag: 'travel' }, 'https://alice.blog.fc2.com/?utag=travel&xml'],
]

const mainUrlCases: Array<[string, string]> = [
  ['https://alice.blog.fc2.com/?xml=', 'https://alice.blog.fc2.com/?xml'],
  ['http://alice.blog26.fc2.com/?xml=', 'http://alice.blog26.fc2.com/?xml'],
  ['https://alice.blog26.fc2.com/?comment=&xml=', 'https://alice.blog26.fc2.com/?comment&xml'],
]

describe('fc2', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(fc2.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a post page', () => {
      const value = 'https://alice.blog.fc2.com/blog-entry-1.html'

      expect(fc2.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog home page', () => {
      const value = 'https://alice.blog.fc2.com/'

      expect(fc2.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a comment query without xml', () => {
      const value = 'https://alice.blog.fc2.com/?comment'

      expect(fc2.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed query on another path', () => {
      const value = 'https://alice.blog.fc2.com/index.php?xml'

      expect(fc2.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed query on another FC2 service', () => {
      const value = 'https://alice.web.fc2.com/?xml'

      expect(fc2.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed query on www above a blog host', () => {
      const value = 'https://www.alice.blog.fc2.com/?xml'

      expect(fc2.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed query on a dotted subdomain of a blog host', () => {
      const value = 'https://bob.alice.blog.fc2.com/?xml'

      expect(fc2.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed query on the blog farm host itself', () => {
      const value = 'https://blog.fc2.com/?xml'

      expect(fc2.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed query on the www host of the blog farm', () => {
      const value = 'https://www.blog.fc2.com/?xml'

      expect(fc2.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed query on fc2.net itself', () => {
      const value = 'https://fc2.net/?xml'

      expect(fc2.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed query on one label under fc2.com', () => {
      const value = 'https://alice.fc2.com/?xml'

      expect(fc2.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed query on another host', () => {
      const value = 'https://example.com/?xml'

      expect(fc2.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an invalid URL', () => {
      const value = 'not a url'

      expect(fc2.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a category feed of a category that is not digits', () => {
      const value = 'https://alice.blog.fc2.com/?xml&category=news'

      expect(fc2.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it.each(buildCases)('should build the %s feed of a blog', (key, value, expected) => {
      const pageFeeds = fc2.feeds.forUrl('https://alice.blog.fc2.com/blog-entry-1.html')

      expect(pageFeeds?.getFeedUrl(key, value)).toBe(expected)
    })

    it('should keep the http scheme of a numbered blog host', () => {
      const value = 'http://alice.blog26.fc2.com/'
      const expected = 'http://alice.blog26.fc2.com/?xml'
      const pageFeeds = fc2.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should build the feed on an fc2.net host', () => {
      const value = 'https://alice.fc2.net/'
      const expected = 'https://alice.fc2.net/?comment&xml'
      const pageFeeds = fc2.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('comments')).toBe(expected)
    })

    it('should encode a space and an & in a tag', () => {
      const value = { tag: 'black cats&dogs' }
      const expected = 'https://alice.blog.fc2.com/?utag=black%20cats%26dogs&xml'
      const pageFeeds = fc2.feeds.forUrl('https://alice.blog.fc2.com/')

      expect(pageFeeds?.getFeedUrl('tag', value)).toBe(expected)
    })

    it('should return undefined for the category feed without a category', () => {
      const value = {}
      const pageFeeds = fc2.feeds.forUrl('https://alice.blog.fc2.com/')

      expect(pageFeeds?.getFeedUrl('category', value)).toBeUndefined()
    })

    it('should return undefined for a feed without the page of a blog', () => {
      const value = {}

      expect(fc2.feeds.getFeedUrl('posts', value)).toBeUndefined()
    })

    it('should return undefined for the category feed of a category that is not digits', () => {
      const value = { category: 'news' }
      const pageFeeds = fc2.feeds.forUrl('https://alice.blog.fc2.com/')

      expect(pageFeeds?.getFeedUrl('category', value)).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the category feed of a blog with its hint', () => {
      const value = { category: '12' }
      const expected: FeedEntry = {
        uri: 'https://alice.blog.fc2.com/?category=12&xml',
        hint: { key: 'fc2:category' },
      }
      const pageFeeds = fc2.feeds.forUrl('https://alice.blog.fc2.com/blog-category-12.html')

      expect(pageFeeds?.getFeedEntry('category', value)).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(mainUrlCases)('should write %s as its main URL', (value, expected) => {
      expect(getMainFeedUrl(value, [fc2])).toBe(expected)
    })

    it('should return undefined for a posts feed already on its main URL', () => {
      const value = 'https://alice.blog.fc2.com/?xml'

      expect(getMainFeedUrl(value, [fc2])).toBeUndefined()
    })

    it('should return undefined for a posts feed over http, which is no alias of https', () => {
      const value = 'http://alice.blog26.fc2.com/?xml'

      expect(getMainFeedUrl(value, [fc2])).toBeUndefined()
    })

    it('should return undefined for a trackbacks feed already on its main URL', () => {
      const value = 'https://alice.fc2.net/?trackback&xml'

      expect(getMainFeedUrl(value, [fc2])).toBeUndefined()
    })

    it('should return undefined for a post page', () => {
      const value = 'https://alice.blog.fc2.com/blog-entry-1.html'

      expect(getMainFeedUrl(value, [fc2])).toBeUndefined()
    })

    it('should return undefined for a feed query on another host', () => {
      const value = 'https://example.com/?xml'

      expect(getMainFeedUrl(value, [fc2])).toBeUndefined()
    })

    it('should return undefined for a category feed of a category that is not digits', () => {
      const value = 'https://alice.blog.fc2.com/?xml=&category=news'

      expect(getMainFeedUrl(value, [fc2])).toBeUndefined()
    })
  })
})
