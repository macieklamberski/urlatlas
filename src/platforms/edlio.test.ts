import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
import { edlio } from './edlio.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.edlio.com/apps/news/rss', { key: 'edlio:news' }],
  ['http://example.edlio.com/apps/news/rss', { key: 'edlio:news' }],
  ['https://example.edlio.com/apps/news/rss?categoryid=12345', { key: 'edlio:news-category' }],
  ['http://example.edlio.com/apps/news/rss?categoryid=12345', { key: 'edlio:news-category' }],
  [
    'https://example.edlio.com/apps/classes/assignment_rss.jsp?classREC_ID=67890',
    { key: 'edlio:assignments' },
  ],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.example.edlio.com/apps/news/rss', { key: 'edlio:news' }],
]

const feedMainUrls = [
  'https://example.edlio.com/apps/news/rss',
  'http://example.edlio.com/apps/news/rss',
  'https://example.edlio.com/apps/news/rss?categoryid=12345',
  'https://example.edlio.com/apps/classes/assignment_rss.jsp?classREC_ID=67890',
]

const feedLeftAloneUrls = [
  'https://example.edlio.com/apps/news/',
  'https://example.com/apps/news/rss',
]

const pageCases: Array<PageCase> = [
  [
    'https://example.com/apps/classes/67890/assignments/',
    'class',
    { classId: '67890', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/apps/classes/67890',
    'class',
    { classId: '67890', scheme: 'https', host: 'example.com' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://example.com/apps/classes/abc/',
  'https://example.com/apps/news/',
  'not-a-url',
]

describe('edlio', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = edlio.feeds.readUrl(value)

      expect(edlio.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a news page', () => {
      const value = 'https://example.edlio.com/apps/news/'

      expect(edlio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a class page', () => {
      const value = 'https://example.edlio.com/apps/classes/67890/'

      expect(edlio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an assignments feed without a class id', () => {
      const value = 'https://example.edlio.com/apps/classes/assignment_rss.jsp'

      expect(edlio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value = 'https://www.edlio.com/apps/news/rss'

      expect(edlio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://edlio.com/apps/news/rss'

      expect(edlio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://news.example.edlio.com/apps/news/rss'

      expect(edlio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://example.com/apps/news/rss'

      expect(edlio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a category id that is not digits', () => {
      const value = 'https://example.edlio.com/apps/news/rss?categoryid=sports'

      expect(edlio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a class id that is not digits', () => {
      const value = 'https://example.edlio.com/apps/classes/assignment_rss.jsp?classREC_ID=algebra'

      expect(edlio.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(edlio.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the news feed of the school a page is on', () => {
      const value = 'https://example.edlio.com/apps/news/'
      const expected = 'https://example.edlio.com/apps/news/rss'
      const pageFeeds = edlio.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('news')).toBe(expected)
    })

    it('should build the news feed of a category', () => {
      const value = 'https://example.edlio.com/apps/news/'
      const params = { categoryId: '12345' }
      const expected = 'https://example.edlio.com/apps/news/rss?categoryid=12345'
      const pageFeeds = edlio.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('news-category', { values: params })).toBe(expected)
    })

    it('should build the assignments feed of a class', () => {
      const value = 'https://example.edlio.com/apps/classes/67890/'
      const params = { classId: '67890' }
      const expected = 'https://example.edlio.com/apps/classes/assignment_rss.jsp?classREC_ID=67890'
      const pageFeeds = edlio.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('assignments', { values: params })).toBe(expected)
    })

    it('should keep the scheme of an http school', () => {
      const value = 'http://example.edlio.com/'
      const expected = 'http://example.edlio.com/apps/news/rss'
      const pageFeeds = edlio.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('news')).toBe(expected)
    })

    it('should build the news feed of a school on its own domain', () => {
      const value = 'https://www.example.org/apps/pages/about'
      const expected = 'https://www.example.org/apps/news/rss'
      const pageFeeds = edlio.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('news')).toBe(expected)
    })

    it('should build the assignments feed of a class on a school on its own domain', () => {
      const value = 'https://www.example.org/apps/classes/67890/'
      const params = { classId: '67890' }
      const expected = 'https://www.example.org/apps/classes/assignment_rss.jsp?classREC_ID=67890'
      const pageFeeds = edlio.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('assignments', { values: params })).toBe(expected)
    })

    it('should return undefined for the category feed without a category id', () => {
      const value = 'https://example.edlio.com/apps/news/'
      const params = {}
      const pageFeeds = edlio.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('news-category', { values: params })).toBeUndefined()
    })

    it('should return undefined for the assignments feed without a class id', () => {
      const value = 'https://example.edlio.com/apps/news/'
      const params = {}
      const pageFeeds = edlio.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('assignments', { values: params })).toBeUndefined()
    })

    it('should return undefined for a category id that is not digits', () => {
      const value = 'https://example.edlio.com/apps/news/'
      const params = { categoryId: 'sports' }
      const pageFeeds = edlio.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('news-category', { values: params })).toBeUndefined()
    })

    it('should return undefined for a class id that is not digits', () => {
      const value = 'https://example.edlio.com/apps/classes/67890/'
      const params = { classId: 'algebra' }
      const pageFeeds = edlio.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('assignments', { values: params })).toBeUndefined()
    })

    it('should return undefined for the news feed without a page', () => {
      expect(edlio.feeds.getFeedUrl('news')).toBeUndefined()
    })
  })

  describe('read', () => {
    it('should read a news category feed under the root of a school domain', () => {
      const value = 'https://example.com/apps/news/rss?categoryid=12345'
      const options = { isAnyHost: true }
      const expected = {
        categoryId: '12345',
        scheme: 'https',
        host: 'example.com',
      }
      const feed = edlio.feeds.readUrl(value, options)

      expect(feed?.key).toBe('news-category')
      expect(feed?.values).toEqual(expected)
    })

    it('should read an assignments feed under the root of a school domain', () => {
      const value = 'https://example.com/apps/classes/assignment_rss.jsp?classREC_ID=67890'
      const options = { isAnyHost: true }
      const expected = {
        classId: '67890',
        scheme: 'https',
        host: 'example.com',
      }
      const feed = edlio.feeds.readUrl(value, options)

      expect(feed?.key).toBe('assignments')
      expect(feed?.values).toEqual(expected)
    })

    it('should return undefined for a news category feed on a school domain without a host', () => {
      const value = 'https://example.com/apps/news/rss?categoryid=12345'

      expect(edlio.feeds.readUrl(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = edlio.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [edlio])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [edlio])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const options = { isAnyHost: true }
      const page: UrlMatch<string, UrlRow> | undefined = edlio.pages.readUrl(value, options)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      const options = { isAnyHost: true }

      expect(edlio.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.com/Apps/classes/67890'
      const options = { isAnyHost: true }
      const page = edlio.pages.readUrl(value, options)

      expect(page?.key).toBe('class')
      expect(page?.isLenientMatch).toBe(true)
    })
  })
})
