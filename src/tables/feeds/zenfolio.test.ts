import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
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

const feedMainUrls = ['http://bobphotography.zenfolio.com/recent.rss']

describe('zenfolio', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(zenfolio, [value, expected], false)
    })

    it('should return undefined for a site page', () => {
      const value = 'https://bobphotography.zenfolio.com/p411800779'

      expect(zenfolio.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the blog page', () => {
      const value = 'https://bobphotography.zenfolio.com/blog'

      expect(zenfolio.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed name under another extension', () => {
      const value = 'https://bobphotography.zenfolio.com/blog.xml'

      expect(zenfolio.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed name below a path', () => {
      const value = 'https://bobphotography.zenfolio.com/blog/recent.rss'

      expect(zenfolio.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://zenfolio.com/blog.rss'

      expect(zenfolio.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value = 'https://www.zenfolio.com/recent.rss'

      expect(zenfolio.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://photos.example.zenfolio.com/recent.rss'

      expect(zenfolio.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://www.alicephoto.example/recent.rss'

      expect(zenfolio.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS recent feed of a site', () => {
      const value = 'https://bobphotography.zenfolio.com/p411800779'
      const expected = 'https://bobphotography.zenfolio.com/recent.rss'
      const pageFeeds = zenfolio.forSite(value)

      expect(pageFeeds?.getFeedUrl('recent', { format: 'rss' })).toBe(expected)
    })

    it('should build the Atom recent feed of a site', () => {
      const value = 'https://bobphotography.zenfolio.com/p411800779'
      const expected = 'https://bobphotography.zenfolio.com/recent.atom'
      const pageFeeds = zenfolio.forSite(value)

      expect(pageFeeds?.getFeedUrl('recent', { format: 'atom' })).toBe(expected)
    })

    it('should build the RSS featured feed of a site', () => {
      const value = 'https://bobphotography.zenfolio.com/p411800779'
      const expected = 'https://bobphotography.zenfolio.com/featured.rss'
      const pageFeeds = zenfolio.forSite(value)

      expect(pageFeeds?.getFeedUrl('featured', { format: 'rss' })).toBe(expected)
    })

    it('should build the Atom featured feed of a site', () => {
      const value = 'https://bobphotography.zenfolio.com/p411800779'
      const expected = 'https://bobphotography.zenfolio.com/featured.atom'
      const pageFeeds = zenfolio.forSite(value)

      expect(pageFeeds?.getFeedUrl('featured', { format: 'atom' })).toBe(expected)
    })

    it('should build the RSS blog feed of a site', () => {
      const value = 'https://bobphotography.zenfolio.com/p411800779'
      const expected = 'https://bobphotography.zenfolio.com/blog.rss'
      const pageFeeds = zenfolio.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog', { format: 'rss' })).toBe(expected)
    })

    it('should build the Atom blog feed of a site', () => {
      const value = 'https://bobphotography.zenfolio.com/p411800779'
      const expected = 'https://bobphotography.zenfolio.com/blog.atom'
      const pageFeeds = zenfolio.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog', { format: 'atom' })).toBe(expected)
    })

    it('should build the RSS blog feed without a format', () => {
      const value = 'https://bobphotography.zenfolio.com/p411800779'
      const expected = 'https://bobphotography.zenfolio.com/blog.rss'
      const pageFeeds = zenfolio.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog')).toBe(expected)
    })

    it('should keep the scheme of an http site', () => {
      const value = 'http://bobphotography.zenfolio.com/'
      const expected = 'http://bobphotography.zenfolio.com/recent.rss'
      const pageFeeds = zenfolio.forSite(value)

      expect(pageFeeds?.getFeedUrl('recent', { format: 'rss' })).toBe(expected)
    })

    it('should build the recent feed of a site on its own domain', () => {
      const value = 'https://www.alicephoto.example/p411800779'
      const expected = 'https://www.alicephoto.example/recent.rss'
      const pageFeeds = zenfolio.forSite(value)

      expect(pageFeeds?.getFeedUrl('recent', { format: 'rss' })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the Atom blog feed of a site with its hint', () => {
      const value = 'https://bobphotography.zenfolio.com/'
      const expected: FeedEntry = {
        uri: 'https://bobphotography.zenfolio.com/blog.atom',
        hint: { key: 'zenfolio:blog', format: 'atom' },
      }
      const pageFeeds = zenfolio.forSite(value)

      expect(pageFeeds?.getFeedEntry('blog', { format: 'atom' })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(zenfolio, [value, value], false)
    })

    it.each(feedUnchangedValues)('should return undefined for %s', (value) => {
      expect(zenfolio.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
