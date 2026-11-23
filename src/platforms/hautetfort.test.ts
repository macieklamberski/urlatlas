import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
import { hautetfort } from './hautetfort.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['http://frank.hautetfort.com/web/index.rss', { key: 'hautetfort:category' }],
  ['http://grace.blogspirit.com/dans-le-18eme/index.rss', { key: 'hautetfort:category' }],
  ['http://alice.hautetfort.com/index.rss', { key: 'hautetfort:posts', format: 'rss' }],
  ['https://alice.hautetfort.com/index.rss', { key: 'hautetfort:posts', format: 'rss' }],
  ['http://alice.hautetfort.com/atom.xml', { key: 'hautetfort:posts', format: 'atom' }],
  ['http://carol.blogspirit.com/atom.xml', { key: 'hautetfort:posts', format: 'atom' }],
  [
    'http://dave.blog.blogspirit-business.com/index.rss',
    { key: 'hautetfort:posts', format: 'rss' },
  ],
  [
    'http://dave.blog.blogspirit-business.com/atom.xml',
    { key: 'hautetfort:posts', format: 'atom' },
  ],
  ['http://dave.blogspirit-business.com/index.rss', { key: 'hautetfort:posts', format: 'rss' }],
]

const feedLeftAloneUrls = [
  'http://alice.hautetfort.com/index.rss',
  'https://alice.hautetfort.com/index.rss',
  'http://carol.blogspirit.com/atom.xml',
  'http://frank.hautetfort.com/web/index.rss',
  'http://alice.hautetfort.com/histoire/',
  'https://example.com/index.rss',
]

const pageCases: Array<PageCase> = [
  ['http://bob.hautetfort.com/', 'blog', { blog: 'bob', domain: 'hautetfort.com', scheme: 'http' }],
  [
    'http://carol.blogspirit.com/',
    'blog',
    { blog: 'carol', domain: 'blogspirit.com', scheme: 'http' },
  ],
  [
    'http://dave.blog.blogspirit-business.com/',
    'blog',
    { blog: 'dave', domain: 'blog.blogspirit-business.com', scheme: 'http' },
  ],
  [
    'http://alice.hautetfort.com/archive/2016/06/15/erin-smith-5815631.html',
    'blog',
    {
      blog: 'alice',
      domain: 'hautetfort.com',
      tail: 'archive/2016/06/15/erin-smith-5815631.html',
      scheme: 'http',
    },
  ],
  [
    'http://alice.hautetfort.com/about.html',
    'blog',
    { blog: 'alice', domain: 'hautetfort.com', tail: 'about.html', scheme: 'http' },
  ],
  [
    'http://alice.hautetfort.com/histoire/',
    'category',
    { blog: 'alice', domain: 'hautetfort.com', category: 'histoire', scheme: 'http' },
  ],
  [
    'http://alice.hautetfort.com/a_contre-temps',
    'category',
    { blog: 'alice', domain: 'hautetfort.com', category: 'a_contre-temps', scheme: 'http' },
  ],
  [
    'http://alice.hautetfort.com/archives/category/histoire/index-2.html',
    'category',
    {
      blog: 'alice',
      domain: 'hautetfort.com',
      category: 'histoire',
      tail: 'index-2.html',
      scheme: 'http',
    },
  ],
  [
    'https://carol.blogspirit.com/',
    'blog',
    { blog: 'carol', domain: 'blogspirit.com', scheme: 'https' },
  ],
  [
    'http://carol.blogspirit.com/atom.xml',
    'blog',
    { blog: 'carol', domain: 'blogspirit.com', tail: 'atom.xml', scheme: 'http' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.hautetfort.com/',
  'https://www.hautetfort.com/explore/posts/tag/graveyard',
  'https://www.blogspirit.com/en/index.php',
  'https://hautetfort.com/',
  'https://www.alice.hautetfort.com/',
  'https://www.alice.blogspirit.com/',
  'https://example.com/histoire/',
  'https://example.com/',
  'not-a-url',
]

describe('hautetfort', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expect(hautetfort.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a category page', () => {
      const value = 'http://alice.hautetfort.com/histoire/'

      expect(hautetfort.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog home page', () => {
      const value = 'http://alice.hautetfort.com/'

      expect(hautetfort.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an Atom file below a category', () => {
      const value = 'http://alice.hautetfort.com/web/atom.xml'

      expect(hautetfort.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed below the archives path of a category', () => {
      const value = 'http://alice.hautetfort.com/archives/category/web/index.rss'

      expect(hautetfort.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'http://blog.alice.hautetfort.com/index.rss'

      expect(hautetfort.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value = 'https://www.hautetfort.com/index.rss'

      expect(hautetfort.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://hautetfort.com/index.rss'

      expect(hautetfort.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www subdomain of a blog', () => {
      const value = 'http://www.alice.hautetfort.com/index.rss'

      expect(hautetfort.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a category feed on another host', () => {
      const value = 'https://example.com/histoire/index.rss'

      expect(hautetfort.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a posts feed on another host', () => {
      const value = 'https://example.com/index.rss'

      expect(hautetfort.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the Atom posts feed of the blog a page is on', () => {
      const value = 'http://alice.hautetfort.com/'
      const params = {}
      const expected = 'http://alice.hautetfort.com/atom.xml'
      const pageFeeds = hautetfort.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts', params, 'atom')).toBe(expected)
    })

    it('should build the RSS posts feed of the blog a page is on', () => {
      const value = 'http://alice.hautetfort.com/'
      const params = {}
      const expected = 'http://alice.hautetfort.com/index.rss'
      const pageFeeds = hautetfort.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts', params, 'rss')).toBe(expected)
    })

    it('should keep the scheme of an https page', () => {
      const value = 'https://alice.hautetfort.com/'
      const params = {}
      const expected = 'https://alice.hautetfort.com/atom.xml'
      const pageFeeds = hautetfort.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts', params, 'atom')).toBe(expected)
    })

    it('should write the scheme given over the scheme of the page', () => {
      const value = 'https://alice.hautetfort.com/'
      const params = { scheme: 'http' }
      const expected = 'http://alice.hautetfort.com/index.rss'
      const pageFeeds = hautetfort.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts', params, 'rss')).toBe(expected)
    })

    it('should build the feed of a category', () => {
      const value = 'https://alice.hautetfort.com/histoire/'
      const params = {
        scheme: 'http',
        category: 'histoire',
      }
      const expected = 'http://alice.hautetfort.com/histoire/index.rss'
      const pageFeeds = hautetfort.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('category', params)).toBe(expected)
    })

    it('should encode a space in a category', () => {
      const value = 'http://grace.blogspirit.com/'
      const params = { category: 'dans le 18eme' }
      const expected = 'http://grace.blogspirit.com/dans%20le%2018eme/index.rss'
      const pageFeeds = hautetfort.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('category', params)).toBe(expected)
    })

    it('should build the posts feed of a business blog', () => {
      const value = 'http://dave.blog.blogspirit-business.com/'
      const params = {}
      const expected = 'http://dave.blog.blogspirit-business.com/index.rss'
      const pageFeeds = hautetfort.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts', params, 'rss')).toBe(expected)
    })

    it('should return undefined for the category feed without a category', () => {
      const value = 'http://grace.blogspirit.com/'
      const params = {}
      const pageFeeds = hautetfort.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('category', params)).toBeUndefined()
    })

    it('should return undefined for the posts feed without a page', () => {
      const value = {}

      expect(hautetfort.feeds.getFeedUrl('posts', value, 'rss')).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [hautetfort])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = hautetfort.pages.read(value)

      expect(page?.key).toBe(key)
      expect(page?.params).toEqual(params)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(hautetfort.pages.read(value)).toBeUndefined()
    })
  })
})
