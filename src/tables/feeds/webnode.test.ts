import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
import { webnode } from './webnode.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.webnode.page/rss/all.xml', { key: 'webnode:articles' }],
  ['http://example.webnode.page/rss/all.xml', { key: 'webnode:articles' }],
  ['https://example.webnode.com.br/rss/all.xml', { key: 'webnode:articles' }],
  ['https://example.webnode.cat/rss/all.xml', { key: 'webnode:articles' }],
  ['https://example.webnode.de/rss/all.xml', { key: 'webnode:articles' }],
  ['https://example.webnode.co.uk/rss/all.xml', { key: 'webnode:articles' }],
  ['https://example.webnode.page/rss/blog.xml', { key: 'webnode:section' }],
  ['http://example.webnode.cz/rss/aktuality.xml', { key: 'webnode:section' }],
  ['https://example.webnode.sk/rss/aktualne.xml', { key: 'webnode:section' }],
]

const feedMainUrlCases = ['https://example.com/rss/all.xml']

const feedMainUrls = ['http://example.webnode.page/rss/all.xml']

describe('webnode', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(webnode, [value, expected], false)
    })

    it('should return undefined for a page on a site subdomain', () => {
      const value = 'https://example.webnode.page/blog/'

      expect(webnode.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a section feed path without its extension', () => {
      const value = 'https://example.webnode.page/rss/blog'

      expect(webnode.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path nested below the feed folder', () => {
      const value = 'https://example.webnode.page/rss/news/blog.xml'

      expect(webnode.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://example.com/rss/all.xml'

      expect(webnode.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://webnode.cz/rss/all.xml'

      expect(webnode.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on www', () => {
      const value = 'https://www.webnode.page/rss/all.xml'

      expect(webnode.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://cms.example.webnode.page/rss/all.xml'

      expect(webnode.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('forSite', () => {
    it('should build the site feed of a page', () => {
      const value = 'https://example.webnode.page/blog/'
      const expected = 'https://example.webnode.page/rss/all.xml'
      const feedUrl = webnode.forSite(value)?.getFeedUrl('articles')

      expect(feedUrl).toBe(expected)
    })

    it('should build the feed of a section', () => {
      const value = 'https://example.webnode.page/blog/'
      const params = { section: 'blog' }
      const expected = 'https://example.webnode.page/rss/blog.xml'
      const feedUrl = webnode.forSite(value)?.getFeedUrl('section', { values: params })

      expect(feedUrl).toBe(expected)
    })

    it('should keep the http scheme of a page', () => {
      const value = 'http://example.org/'
      const expected = 'http://example.org/rss/all.xml'
      const feedUrl = webnode.forSite(value)?.getFeedUrl('articles')

      expect(feedUrl).toBe(expected)
    })

    it('should return the site feed of a site on its own domain with its hint', () => {
      const value = 'https://example.com/'
      const expected: FeedEntry = {
        uri: 'https://example.com/rss/all.xml',
        hint: { key: 'webnode:articles' },
      }
      const articles = webnode.forSite(value)?.getFeedEntry('articles')

      expect(articles).toEqual(expected)
    })

    it('should return the section feed of a site on its own domain with its hint', () => {
      const value = 'https://example.com/blog/'
      const params = { section: 'blog' }
      const expected: FeedEntry = {
        uri: 'https://example.com/rss/blog.xml',
        hint: { key: 'webnode:section' },
      }
      const section = webnode.forSite(value)?.getFeedEntry('section', { values: params })

      expect(section).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(webnode, [value, value], false)
    })

    it.each(feedMainUrlCases)('should return undefined for %s', (value) => {
      expect(webnode.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should drop www in front of a site under http', () => {
      const value = 'http://www.example.webnode.page/rss/all.xml'
      const expected = 'http://example.webnode.page/rss/all.xml'

      expect(webnode.getMainFeedUrl(value)).toBe(expected)
    })
  })
})
