import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { wix } from './wix.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.wixsite.com/mysite/blog-feed.xml', { key: 'wix:blog' }],
  ['http://alice.wixsite.com/mysite/blog-feed.xml', { key: 'wix:blog' }],
  ['https://alice.wixsite.com/mysite/blog-feed.xml?lang=en', { key: 'wix:blog' }],
  ['https://alice.wixsite.com/mysite/de/blog-feed.xml', { key: 'wix:blog' }],
  ['https://alice.wixsite.com/mysite/blog/blog-feed.xml', { key: 'wix:blog' }],
  ['https://alice.wixstudio.com/mysite/blog-feed.xml', { key: 'wix:blog' }],
  ['http://alice.wixstudio.com/mysite/blog-feed.xml', { key: 'wix:blog' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://alice.wixsite.com/mysite/de/blog-feed.xml',
    'https://alice.wixsite.com/mysite/blog-feed.xml',
  ],
  [
    'https://alice.wixstudio.com/mysite/blog/blog-feed.xml',
    'https://alice.wixstudio.com/mysite/blog-feed.xml',
  ],
]

const feedLeftAloneUrls = ['https://alice.wixsite.com/mysite/blog-feed.xml/']

const pageCases: Array<PageCase> = [
  [
    'https://alice.wixsite.com/mysite',
    'freeSite',
    { scheme: 'https', account: 'alice', domain: 'wixsite.com', site: 'mysite' },
  ],
  [
    'https://alice.wixsite.com/mysite/blog',
    'freeSite',
    { scheme: 'https', account: 'alice', domain: 'wixsite.com', site: 'mysite' },
  ],
  [
    'https://alice.wixstudio.com/mysite/blog',
    'freeSite',
    { scheme: 'https', account: 'alice', domain: 'wixstudio.com', site: 'mysite' },
  ],
  [
    'http://account.wixsite.com/mysite/post/hello',
    'freeSite',
    { scheme: 'http', account: 'account', domain: 'wixsite.com', site: 'mysite' },
  ],
  ['https://static.parastorage.com/services/app.js', 'asset', { scheme: 'https' }],
  ['http://static.parastorage.com/services/app.js', 'asset', { scheme: 'http' }],
]

const anyHostPageCases: Array<PageCase> = [
  ['https://example.com/', 'site', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/post/a-post', 'site', { scheme: 'https', host: 'example.com' }],
  ['https://www.example.com/blog', 'site', { scheme: 'https', host: 'www.example.com' }],
  ['http://www.example.com/post/a-post', 'site', { scheme: 'http', host: 'www.example.com' }],
]

const refusedPageValues: Array<string> = [
  'https://www.alice.wixstudio.com/mysite/blog',
  'https://www.alice.wixsite.com/mysite/blog',
  'https://alice.wixsite.com/',
  'https://wixsite.com/mysite/blog',
  'https://www.wixsite.com/mysite/blog',
  'https://a.alice.wixsite.com/mysite/blog',
  'https://www.example.com/blog',
  'https://cdn.parastorage.com/services/app.js',
  'not-a-url',
]

describe('wix', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = wix.feeds.readUrl(value)

      expect(wix.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a page of a free site', () => {
      const value = 'https://alice.wixsite.com/mysite/post/hello'

      expect(wix.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog feed two segments below the site path', () => {
      const value = 'https://alice.wixsite.com/mysite/en/us/blog-feed.xml'

      expect(wix.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog feed at the root of a wixsite.com account', () => {
      const value = 'https://alice.wixsite.com/blog-feed.xml'

      expect(wix.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog feed at the root of a wixstudio.com account', () => {
      const value = 'https://alice.wixstudio.com/blog-feed.xml'

      expect(wix.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog feed on www.wixsite.com', () => {
      const value = 'https://www.wixsite.com/mysite/blog-feed.xml'

      expect(wix.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog feed on the wixsite.com apex', () => {
      const value = 'https://wixsite.com/mysite/blog-feed.xml'

      expect(wix.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog feed on a nested subdomain', () => {
      const value = 'https://a.alice.wixsite.com/mysite/blog-feed.xml'

      expect(wix.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the blog feed of a custom domain', () => {
      const value = 'https://www.example.com/blog-feed.xml'

      expect(wix.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog feed under a path of a custom domain', () => {
      const value = 'https://example.com/mysite/blog-feed.xml'

      expect(wix.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the blog feed under the site path of a free site', () => {
      const value = {
        scheme: 'https',
        host: 'alice.wixsite.com',
        site: 'mysite',
      }
      const expected = 'https://alice.wixsite.com/mysite/blog-feed.xml'

      expect(wix.feeds.getFeedUrl('blog', { values: value })).toBe(expected)
    })

    it('should encode a space in the site path', () => {
      const value = {
        scheme: 'https',
        host: 'alice.wixsite.com',
        site: 'my site',
      }
      const expected = 'https://alice.wixsite.com/my%20site/blog-feed.xml'

      expect(wix.feeds.getFeedUrl('blog', { values: value })).toBe(expected)
    })

    it('should build the blog feed at the root of a site without a site path', () => {
      const value = {
        scheme: 'https',
        host: 'www.example.com',
      }
      const expected = 'https://www.example.com/blog-feed.xml'

      expect(wix.feeds.getFeedUrl('blog', { values: value })).toBe(expected)
    })

    it('should return undefined for the blog feed without a host', () => {
      const value = {}

      expect(wix.feeds.getFeedUrl('blog', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the blog feed of a free site with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'alice.wixsite.com',
        site: 'mysite',
      }
      const expected: FeedEntry = {
        uri: 'https://alice.wixsite.com/mysite/blog-feed.xml',
        hint: { key: 'wix:blog' },
      }

      expect(wix.feeds.getFeedEntry('blog', { values: value })).toEqual(expected)
    })
  })

  describe('forSite', () => {
    it('should build the blog feed under the site path of a free site page', () => {
      const value = 'https://alice.wixsite.com/mysite/post/hello'
      const params = { site: 'mysite' }
      const expected = 'https://alice.wixsite.com/mysite/blog-feed.xml'
      const pageFeeds = wix.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog', { values: params })).toBe(expected)
    })

    it('should build the blog feed under the site path of a Wix Studio free site page', () => {
      const value = 'https://alice.wixstudio.com/mysite/post/hello'
      const params = { site: 'mysite' }
      const expected = 'https://alice.wixstudio.com/mysite/blog-feed.xml'
      const pageFeeds = wix.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog', { values: params })).toBe(expected)
    })

    it('should build the blog feed at the root of a page on its own domain', () => {
      const value = 'https://www.example.com/post/a-post'
      const expected = 'https://www.example.com/blog-feed.xml'
      const pageFeeds = wix.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog')).toBe(expected)
    })

    it('should keep the http scheme of a page on its own domain', () => {
      const value = 'http://www.example.com/post/a-post'
      const expected = 'http://www.example.com/blog-feed.xml'
      const pageFeeds = wix.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog')).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [wix])).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = wix.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [wix])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a blog feed already on its main URL', () => {
      const value = 'https://alice.wixsite.com/mysite/blog-feed.xml'

      expect(getMainFeedUrl(value, [wix])).toBe(value)
    })

    it('should keep a blog feed over http', () => {
      const value = 'http://alice.wixsite.com/mysite/blog-feed.xml'

      expect(getMainFeedUrl(value, [wix])).toBe(value)
    })

    it('should return undefined for a blog feed at the root of a wixsite.com account', () => {
      const value = 'https://alice.wixsite.com/blog-feed.xml'

      expect(getMainFeedUrl(value, [wix])).toBeUndefined()
    })

    it('should return undefined for the blog feed of a custom domain', () => {
      const value = 'https://example.com/blog-feed.xml'

      expect(getMainFeedUrl(value, [wix])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = wix.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(wix.pages.readUrl(value)).toBeUndefined()
    })

    it.each(anyHostPageCases)('should read %s on any host as the %s page', (value, key, params) => {
      const options = { isAnyHost: true }
      const page: UrlMatch<string, UrlRow> | undefined = wix.pages.readUrl(value, options)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for an account host on any host', () => {
      const value = 'https://alice.wixsite.com/'
      const options = { isAnyHost: true }

      expect(wix.pages.readUrl(value, options)).toBeUndefined()
    })
  })
})
