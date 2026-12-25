import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
import { exblog } from './exblog.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.exblog.jp/index.xml', { key: 'exblog:posts', format: 'rss' }],
  ['https://example.exblog.jp/atom.xml', { key: 'exblog:posts', format: 'atom' }],
  ['http://example.exblog.jp/index.xml', { key: 'exblog:posts', format: 'rss' }],
  ['http://example.exblog.jp/atom.xml', { key: 'exblog:posts', format: 'atom' }],
  ['https://example.exblog.jp/i12/index.xml', { key: 'exblog:category', format: 'rss' }],
  ['https://example.exblog.jp/i12/atom.xml', { key: 'exblog:category', format: 'atom' }],
  ['http://example.exblog.jp/i12/index.xml', { key: 'exblog:category', format: 'rss' }],
  ['http://example.exblog.jp/i12/atom.xml', { key: 'exblog:category', format: 'atom' }],
]

const feedMainUrls = ['http://example.exblog.jp/index.xml', 'http://example.exblog.jp/i12/atom.xml']

const feedLeftAloneUrls = [
  'https://example.exblog.jp/i12/',
  'https://www.exblog.jp/index.xml',
  'https://example.com/index.xml',
]

describe('exblog', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(exblog, [value, expected], false)
    })

    it('should return undefined for a category page', () => {
      const value = 'https://example.exblog.jp/i12/'

      expect(exblog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a post page', () => {
      const value = 'https://example.exblog.jp/30123456/'

      expect(exblog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog home page', () => {
      const value = 'https://example.exblog.jp/'

      expect(exblog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a category feed without a category id', () => {
      const value = 'https://example.exblog.jp/i/index.xml'

      expect(exblog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a word in place of the category id', () => {
      const value = 'https://example.exblog.jp/index/index.xml'

      expect(exblog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed below a segment without the i prefix', () => {
      const value = 'https://example.exblog.jp/12/index.xml'

      expect(exblog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another file below a category', () => {
      const value = 'https://example.exblog.jp/i12/rss.xml'

      expect(exblog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the portal', () => {
      const value = 'https://www.exblog.jp/index.xml'

      expect(exblog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://exblog.jp/index.xml'

      expect(exblog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.example.exblog.jp/index.xml'

      expect(exblog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/index.xml'

      expect(exblog.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS posts feed of the blog a page is on', () => {
      const value = 'https://example.exblog.jp/30123456/'
      const params = {}
      const expected = 'https://example.exblog.jp/index.xml'
      const pageFeeds = exblog.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom posts feed of the blog a page is on', () => {
      const value = 'https://example.exblog.jp/30123456/'
      const params = {}
      const expected = 'https://example.exblog.jp/atom.xml'
      const pageFeeds = exblog.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS feed of a category', () => {
      const value = 'https://example.exblog.jp/i12/'
      const params = { category: '12' }
      const expected = 'https://example.exblog.jp/i12/index.xml'
      const pageFeeds = exblog.forSite(value)

      expect(pageFeeds?.getFeedUrl('category', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom feed of a category', () => {
      const value = 'https://example.exblog.jp/i12/'
      const params = { category: '12' }
      const expected = 'https://example.exblog.jp/i12/atom.xml'
      const pageFeeds = exblog.forSite(value)

      expect(pageFeeds?.getFeedUrl('category', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should keep the scheme of an http page', () => {
      const value = 'http://example.exblog.jp/'
      const params = { category: '12' }
      const expected = 'http://example.exblog.jp/i12/atom.xml'
      const pageFeeds = exblog.forSite(value)

      expect(pageFeeds?.getFeedUrl('category', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should write the scheme given over the scheme of the page', () => {
      const value = 'https://example.exblog.jp/'
      const params = { scheme: 'http' }
      const expected = 'http://example.exblog.jp/index.xml'
      const pageFeeds = exblog.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should return undefined for the category feed of a word in place of the category id', () => {
      const value = 'https://example.exblog.jp/'
      const params = { category: 'ndex' }
      const pageFeeds = exblog.forSite(value)

      expect(pageFeeds?.getFeedUrl('category', { values: params, format: 'rss' })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the Atom feed of a category with its hint', () => {
      const value = 'https://example.exblog.jp/i12/'
      const params = { category: '12' }
      const expected: FeedEntry = {
        uri: 'https://example.exblog.jp/i12/atom.xml',
        hint: { key: 'exblog:category', format: 'atom' },
      }
      const pageFeeds = exblog.forSite(value)

      expect(pageFeeds?.getFeedEntry('category', { values: params, format: 'atom' })).toEqual(
        expected,
      )
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(exblog, [value, value], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(exblog.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
