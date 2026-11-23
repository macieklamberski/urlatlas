import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase } from './cases.js'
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

const feedMainUrlCases = [
  'https://example.webnode.page/rss/all.xml',
  'http://example.webnode.page/rss/all.xml',
  'https://example.webnode.sk/rss/aktualne.xml',
  'https://example.com/rss/all.xml',
]

describe('webnode', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expect(webnode.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a page on a site subdomain', () => {
      const value = 'https://example.webnode.page/blog/'

      expect(webnode.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a section feed path without its extension', () => {
      const value = 'https://example.webnode.page/rss/blog'

      expect(webnode.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path nested below the feed folder', () => {
      const value = 'https://example.webnode.page/rss/news/blog.xml'

      expect(webnode.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://example.com/rss/all.xml'

      expect(webnode.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://webnode.cz/rss/all.xml'

      expect(webnode.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on www', () => {
      const value = 'https://www.webnode.page/rss/all.xml'

      expect(webnode.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://cms.example.webnode.page/rss/all.xml'

      expect(webnode.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on www in front of a site', () => {
      const value = 'https://www.example.webnode.page/rss/all.xml'

      expect(webnode.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should return undefined for the site feed without a page', () => {
      const value = {}

      expect(webnode.feeds.getFeedUrl('articles', value)).toBeUndefined()
    })
  })

  describe('forUrl', () => {
    it('should build the site feed of a page', () => {
      const value = 'https://example.webnode.page/blog/'
      const expected = 'https://example.webnode.page/rss/all.xml'
      const feedUrl = webnode.feeds.forUrl(value)?.getFeedUrl('articles')

      expect(feedUrl).toBe(expected)
    })

    it('should build the feed of a section', () => {
      const value = 'https://example.webnode.page/blog/'
      const params = { section: 'blog' }
      const expected = 'https://example.webnode.page/rss/blog.xml'
      const feedUrl = webnode.feeds.forUrl(value)?.getFeedUrl('section', params)

      expect(feedUrl).toBe(expected)
    })

    it('should encode a space in a section', () => {
      const value = 'https://example.webnode.page/'
      const params = { section: 'my news' }
      const expected = 'https://example.webnode.page/rss/my%20news.xml'
      const feedUrl = webnode.feeds.forUrl(value)?.getFeedUrl('section', params)

      expect(feedUrl).toBe(expected)
    })

    it('should return undefined for the section feed without a section', () => {
      const value = 'https://example.webnode.page/blog/'
      const feedUrl = webnode.feeds.forUrl(value)?.getFeedUrl('section')

      expect(feedUrl).toBeUndefined()
    })

    it('should keep the http scheme of a page', () => {
      const value = 'http://example.org/'
      const expected = 'http://example.org/rss/all.xml'
      const feedUrl = webnode.feeds.forUrl(value)?.getFeedUrl('articles')

      expect(feedUrl).toBe(expected)
    })

    it('should return the site feed of a site on its own domain with its hint', () => {
      const value = 'https://example.com/'
      const expected: FeedEntry = {
        uri: 'https://example.com/rss/all.xml',
        hint: { key: 'webnode:articles' },
      }
      const articles = webnode.feeds.forUrl(value)?.getFeedEntry('articles')

      expect(articles).toEqual(expected)
    })

    it('should return the section feed of a site on its own domain with its hint', () => {
      const value = 'https://example.com/blog/'
      const params = { section: 'blog' }
      const expected: FeedEntry = {
        uri: 'https://example.com/rss/blog.xml',
        hint: { key: 'webnode:section' },
      }
      const section = webnode.feeds.forUrl(value)?.getFeedEntry('section', params)

      expect(section).toEqual(expected)
    })

    it('should return undefined for an invalid URL', () => {
      const value = 'not a url'

      expect(webnode.feeds.forUrl(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [webnode])).toBeUndefined()
    })
  })
})
