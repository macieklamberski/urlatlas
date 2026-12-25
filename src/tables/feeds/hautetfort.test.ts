import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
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

const feedMainUrls = [
  'http://alice.hautetfort.com/index.rss',
  'http://carol.blogspirit.com/atom.xml',
  'http://frank.hautetfort.com/web/index.rss',
]

const feedLeftAloneUrls = ['http://alice.hautetfort.com/histoire/', 'https://example.com/index.rss']

describe('hautetfort', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(hautetfort, [value, expected], false)
    })

    it('should return undefined for a category page', () => {
      const value = 'http://alice.hautetfort.com/histoire/'

      expect(hautetfort.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog home page', () => {
      const value = 'http://alice.hautetfort.com/'

      expect(hautetfort.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an Atom file below a category', () => {
      const value = 'http://alice.hautetfort.com/web/atom.xml'

      expect(hautetfort.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed below the archives path of a category', () => {
      const value = 'http://alice.hautetfort.com/archives/category/web/index.rss'

      expect(hautetfort.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'http://blog.alice.hautetfort.com/index.rss'

      expect(hautetfort.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value = 'https://www.hautetfort.com/index.rss'

      expect(hautetfort.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://hautetfort.com/index.rss'

      expect(hautetfort.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a category feed on another host', () => {
      const value = 'https://example.com/histoire/index.rss'

      expect(hautetfort.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a posts feed on another host', () => {
      const value = 'https://example.com/index.rss'

      expect(hautetfort.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the Atom posts feed of the blog a page is on', () => {
      const value = 'http://alice.hautetfort.com/'
      const params = {}
      const expected = 'http://alice.hautetfort.com/atom.xml'
      const pageFeeds = hautetfort.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS posts feed of the blog a page is on', () => {
      const value = 'http://alice.hautetfort.com/'
      const params = {}
      const expected = 'http://alice.hautetfort.com/index.rss'
      const pageFeeds = hautetfort.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the feed over http for an https page', () => {
      const value = 'https://alice.hautetfort.com/'
      const params = {}
      const expected = 'http://alice.hautetfort.com/atom.xml'
      const pageFeeds = hautetfort.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the feed of a category', () => {
      const value = 'https://alice.hautetfort.com/histoire/'
      const params = { category: 'histoire' }
      const expected = 'http://alice.hautetfort.com/histoire/index.rss'
      const pageFeeds = hautetfort.forSite(value)

      expect(pageFeeds?.getFeedUrl('category', { values: params })).toBe(expected)
    })

    it('should build the posts feed of a business blog', () => {
      const value = 'http://dave.blog.blogspirit-business.com/'
      const params = {}
      const expected = 'http://dave.blog.blogspirit-business.com/index.rss'
      const pageFeeds = hautetfort.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(hautetfort, [value, value], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(hautetfort.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
