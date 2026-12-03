import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
import { zenfolio } from './zenfolio.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://bobphotography.zenfolio.com/recent.rss', { key: 'zenfolio:recent', format: 'rss' }],
  ['https://bobphotography.zenfolio.com/recent.atom', { key: 'zenfolio:recent', format: 'atom' }],
  ['https://bobphotography.zenfolio.com/featured.rss', { key: 'zenfolio:featured', format: 'rss' }],
  [
    'https://bobphotography.zenfolio.com/featured.atom',
    { key: 'zenfolio:featured', format: 'atom' },
  ],
  ['https://bobphotography.zenfolio.com/blog.rss', { key: 'zenfolio:blog', format: 'rss' }],
  ['https://bobphotography.zenfolio.com/blog.atom', { key: 'zenfolio:blog', format: 'atom' }],
  ['http://bobphotography.zenfolio.com/recent.rss', { key: 'zenfolio:recent', format: 'rss' }],
]

const feedUnchangedValues: Array<string> = ['http://www.alicephoto.example/recent.rss']

const pageCases: Array<PageCase> = [
  [
    'https://bobphotography.zenfolio.com/',
    'site',
    { site: 'bobphotography', domain: 'zenfolio.com', scheme: 'https' },
  ],
  ['https://zenfolio.com/blog/', 'platform', { host: 'zenfolio.com', scheme: 'https' }],
  ['https://www.zenfolio.com/', 'platform', { host: 'www.zenfolio.com', scheme: 'https' }],
  [
    'https://photos.example.zenfolio.com/',
    'platform',
    { host: 'photos.example.zenfolio.com', scheme: 'https' },
  ],
  [
    'http://bobphotography.zenfolio.com/',
    'site',
    { site: 'bobphotography', domain: 'zenfolio.com', scheme: 'http' },
  ],
  [
    'http://bobphotography.zenfolio.com/recent.rss',
    'site',
    { site: 'bobphotography', domain: 'zenfolio.com', scheme: 'http' },
  ],
  [
    'https://bobphotography.zenfolio.com/blog.atom',
    'site',
    { site: 'bobphotography', domain: 'zenfolio.com', scheme: 'https' },
  ],
  ['https://cdn.zenfolio.com/zf/css/style.css', 'asset', { scheme: 'https' }],
  ['http://cdn.zenfolio.com/zf/', 'asset', { scheme: 'http' }],
  ['https://cdn.zenfolio.com/zf', 'asset', { scheme: 'https' }],
]

const refusedPageValues: Array<string> = ['not-a-url']

const feedMainUrls = [
  'https://bobphotography.zenfolio.com/recent.rss',
  'http://bobphotography.zenfolio.com/recent.rss',
  'https://bobphotography.zenfolio.com/blog.atom',
]

describe('zenfolio', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = zenfolio.feeds.readUrl(value)

      expect(zenfolio.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a site page', () => {
      const value = 'https://bobphotography.zenfolio.com/p411800779'

      expect(zenfolio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the blog page', () => {
      const value = 'https://bobphotography.zenfolio.com/blog'

      expect(zenfolio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed name under another extension', () => {
      const value = 'https://bobphotography.zenfolio.com/blog.xml'

      expect(zenfolio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed name below a path', () => {
      const value = 'https://bobphotography.zenfolio.com/blog/recent.rss'

      expect(zenfolio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://zenfolio.com/blog.rss'

      expect(zenfolio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value = 'https://www.zenfolio.com/recent.rss'

      expect(zenfolio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://photos.example.zenfolio.com/recent.rss'

      expect(zenfolio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://www.alicephoto.example/recent.rss'

      expect(zenfolio.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS recent feed of a site', () => {
      const value = 'https://bobphotography.zenfolio.com/p411800779'
      const expected = 'https://bobphotography.zenfolio.com/recent.rss'
      const pageFeeds = zenfolio.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('recent', { format: 'rss' })).toBe(expected)
    })

    it('should build the Atom recent feed of a site', () => {
      const value = 'https://bobphotography.zenfolio.com/p411800779'
      const expected = 'https://bobphotography.zenfolio.com/recent.atom'
      const pageFeeds = zenfolio.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('recent', { format: 'atom' })).toBe(expected)
    })

    it('should build the RSS featured feed of a site', () => {
      const value = 'https://bobphotography.zenfolio.com/p411800779'
      const expected = 'https://bobphotography.zenfolio.com/featured.rss'
      const pageFeeds = zenfolio.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('featured', { format: 'rss' })).toBe(expected)
    })

    it('should build the Atom featured feed of a site', () => {
      const value = 'https://bobphotography.zenfolio.com/p411800779'
      const expected = 'https://bobphotography.zenfolio.com/featured.atom'
      const pageFeeds = zenfolio.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('featured', { format: 'atom' })).toBe(expected)
    })

    it('should build the RSS blog feed of a site', () => {
      const value = 'https://bobphotography.zenfolio.com/p411800779'
      const expected = 'https://bobphotography.zenfolio.com/blog.rss'
      const pageFeeds = zenfolio.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog', { format: 'rss' })).toBe(expected)
    })

    it('should build the Atom blog feed of a site', () => {
      const value = 'https://bobphotography.zenfolio.com/p411800779'
      const expected = 'https://bobphotography.zenfolio.com/blog.atom'
      const pageFeeds = zenfolio.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog', { format: 'atom' })).toBe(expected)
    })

    it('should build the RSS blog feed without a format', () => {
      const value = 'https://bobphotography.zenfolio.com/p411800779'
      const expected = 'https://bobphotography.zenfolio.com/blog.rss'
      const pageFeeds = zenfolio.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog')).toBe(expected)
    })

    it('should keep the scheme of an http site', () => {
      const value = 'http://bobphotography.zenfolio.com/'
      const expected = 'http://bobphotography.zenfolio.com/recent.rss'
      const pageFeeds = zenfolio.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('recent', { format: 'rss' })).toBe(expected)
    })

    it('should build the recent feed of a site on its own domain', () => {
      const value = 'https://www.alicephoto.example/p411800779'
      const expected = 'https://www.alicephoto.example/recent.rss'
      const pageFeeds = zenfolio.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('recent', { format: 'rss' })).toBe(expected)
    })

    it('should return undefined without the page of a site', () => {
      const value = {}

      expect(zenfolio.feeds.getFeedUrl('recent', { values: value, format: 'rss' })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the Atom blog feed of a site with its hint', () => {
      const value = 'https://bobphotography.zenfolio.com/'
      const expected: FeedEntry = {
        uri: 'https://bobphotography.zenfolio.com/blog.atom',
        hint: { key: 'zenfolio:blog', format: 'atom' },
      }
      const pageFeeds = zenfolio.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('blog', { format: 'atom' })).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should return undefined for a URL that does not parse', () => {
      const value = 'not-a-url'

      expect(zenfolio.feeds.forSite(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = zenfolio.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [zenfolio])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedUnchangedValues)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [zenfolio])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = zenfolio.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(zenfolio.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://cdn.zenfolio.com/Zf'
      const page = zenfolio.pages.readUrl(value)

      expect(page?.key).toBe('asset')
      expect(page?.isLenientMatch).toBe(true)
    })
  })
})
