import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow, UrlValues } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { fc2 } from './fc2.js'

type Fc2Key = Parameters<typeof fc2.feeds.getFeedUrl>[0]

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
  ['https://www.alice.blog.fc2.com/?xml', { key: 'fc2:posts' }],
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
  ['https://www.alice.blog.fc2.com/?xml', 'https://alice.blog.fc2.com/?xml'],
]

const pageCases: Array<PageCase> = [
  ['https://someone.blog.fc2.com/', 'blog', { host: 'someone.blog.fc2.com', scheme: 'https' }],
  [
    'https://someone.blog123.fc2.com/',
    'blog',
    { host: 'someone.blog123.fc2.com', scheme: 'https' },
  ],
  ['https://someone.fc2.net/', 'blog', { host: 'someone.fc2.net', scheme: 'https' }],
  [
    'https://someone.blog.fc2.com/blog-category-12-2.html',
    'category',
    { host: 'someone.blog.fc2.com', category: '12', pageNumber: '2', scheme: 'https' },
  ],
  [
    'https://someone.fc2.net/?tag=%E6%97%85',
    'tag',
    { host: 'someone.fc2.net', tag: '旅', scheme: 'https' },
  ],
  ['https://example.blog.fc2.com/', 'blog', { host: 'example.blog.fc2.com', scheme: 'https' }],
  ['http://example.blog26.fc2.com/', 'blog', { host: 'example.blog26.fc2.com', scheme: 'http' }],
  [
    'https://example.blog.fc2.com/blog-entry-1.html',
    'blog',
    { host: 'example.blog.fc2.com', scheme: 'https' },
  ],
  [
    'http://example.blog26.fc2.com/blog-category-12.html',
    'category',
    { host: 'example.blog26.fc2.com', category: '12', scheme: 'http' },
  ],
  [
    'https://example.fc2.net/?tag=example',
    'tag',
    { host: 'example.fc2.net', tag: 'example', scheme: 'https' },
  ],
  ['https://www.someone.blog.fc2.com/', 'blog', { host: 'someone.blog.fc2.com', scheme: 'https' }],
  ['https://www.someone.fc2.net/', 'blog', { host: 'someone.fc2.net', scheme: 'https' }],
]

const refusedPageValues: Array<string> = [
  'https://www.blog.fc2.com/',
  'https://blog.fc2.com/',
  'http://someone.blog126.fc2blog.us/',
  'https://fc2.com/',
  'https://example.web.fc2.com/',
  'https://example.com/',
  'not-a-url',
]

describe('fc2', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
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
    it.each(feedBuildCases)('should build the %s feed of a blog', (key, value, expected) => {
      const pageFeeds = fc2.feeds.forSite('https://alice.blog.fc2.com/blog-entry-1.html')

      expect(pageFeeds?.getFeedUrl(key, { values: value })).toBe(expected)
    })

    it('should keep the http scheme of a numbered blog host', () => {
      const value = 'http://alice.blog26.fc2.com/'
      const expected = 'http://alice.blog26.fc2.com/?xml'
      const pageFeeds = fc2.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should build the feed on an fc2.net host', () => {
      const value = 'https://alice.fc2.net/'
      const expected = 'https://alice.fc2.net/?xml&comment'
      const pageFeeds = fc2.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('comments')).toBe(expected)
    })

    it('should encode a space and an & in a tag', () => {
      const value = { tag: 'black cats&dogs' }
      const expected = 'https://alice.blog.fc2.com/?xml&utag=black%20cats%26dogs'
      const pageFeeds = fc2.feeds.forSite('https://alice.blog.fc2.com/')

      expect(pageFeeds?.getFeedUrl('tag', { values: value })).toBe(expected)
    })

    it('should return undefined for the category feed without a category', () => {
      const value = {}
      const pageFeeds = fc2.feeds.forSite('https://alice.blog.fc2.com/')

      expect(pageFeeds?.getFeedUrl('category', { values: value })).toBeUndefined()
    })

    it('should return undefined for a feed without the page of a blog', () => {
      const value = {}

      expect(fc2.feeds.getFeedUrl('posts', { values: value })).toBeUndefined()
    })

    it('should return undefined for the category feed of a category that is not digits', () => {
      const value = { category: 'news' }
      const pageFeeds = fc2.feeds.forSite('https://alice.blog.fc2.com/')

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
      const pageFeeds = fc2.feeds.forSite('https://alice.blog.fc2.com/blog-category-12.html')

      expect(pageFeeds?.getFeedEntry('category', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expect(getMainFeedUrl(value, [fc2])).toBe(expected)
    })

    it('should keep a posts feed already on its main URL', () => {
      const value = 'https://alice.blog.fc2.com/?xml'

      expect(getMainFeedUrl(value, [fc2])).toBe(value)
    })

    it('should keep a posts feed over http, which is no alias of https', () => {
      const value = 'http://alice.blog26.fc2.com/?xml'

      expect(getMainFeedUrl(value, [fc2])).toBe(value)
    })

    it('should keep a trackbacks feed already on its main URL', () => {
      const value = 'https://alice.fc2.net/?xml&trackback'

      expect(getMainFeedUrl(value, [fc2])).toBe(value)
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

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = fc2.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(fc2.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://someone.blog.fc2.com/Blog-category-12-2.html'
      const page = fc2.pages.readUrl(value)

      expect(page?.key).toBe('category')
      expect(page?.isLenientMatch).toBe(true)
    })
  })
})
