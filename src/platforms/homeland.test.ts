import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase } from './cases.js'
import { homeland } from './homeland.js'

const anyHostPageCases: Array<PageCase> = [
  [
    'https://example.com/topics/node12',
    'node',
    { node: '12', scheme: 'https', host: 'example.com' },
  ],
  ['https://example.com/topics', 'topics', { scheme: 'https', host: 'example.com' }],
  ['https://example.org/topics', 'topics', { scheme: 'https', host: 'example.org' }],
  [
    'https://example.org/topics/node41',
    'node',
    { node: '41', scheme: 'https', host: 'example.org' },
  ],
  ['https://example.org/topics/node41x', 'topics', { scheme: 'https', host: 'example.org' }],
]

const edgeAnyHostPageCases: Array<PageCase> = [
  [
    'https://example.org/topics/Node41',
    'node',
    { node: '41', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/Topics/node41',
    'node',
    { node: '41', scheme: 'https', host: 'example.org' },
  ],
]

const refusedPageValues: Array<string> = ['not-a-url']

describe('homeland', () => {
  describe('getFeedHint', () => {
    it('should return undefined for a topics feed, which nothing in the URL names', () => {
      const value = 'https://example.org/topics/feed'

      expect(homeland.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a node feed, which nothing in the URL names', () => {
      const value = 'https://example.org/topics/node41/feed'

      expect(homeland.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a topics page', () => {
      const value = 'https://example.org/topics'

      expect(homeland.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the topics feed on the forum of a page', () => {
      const value = 'https://example.org/topics'
      const expected = 'https://example.org/topics/feed'
      const pageFeeds = homeland.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('topics')).toBe(expected)
    })

    it('should build the feed of a node on the forum of a page', () => {
      const value = 'https://example.org/topics/node41'
      const params = { node: '41' }
      const expected = 'https://example.org/topics/node41/feed'
      const pageFeeds = homeland.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('node', { values: params })).toBe(expected)
    })

    it('should keep the scheme of an http forum', () => {
      const value = 'http://example.org/topics/node41'
      const expected = 'http://example.org/topics/feed'
      const pageFeeds = homeland.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('topics')).toBe(expected)
    })

    it('should return undefined for the node feed without a node', () => {
      const value = 'https://example.org/topics/node41'
      const params = {}
      const pageFeeds = homeland.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('node', { values: params })).toBeUndefined()
    })

    it('should return undefined for the topics feed without a page', () => {
      expect(homeland.feeds.getFeedUrl('topics')).toBeUndefined()
    })
  })

  describe('forUrl', () => {
    it('should return undefined for a URL that does not parse', () => {
      const value = 'not-a-url'

      expect(homeland.feeds.forSite(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a topics feed on a forum', () => {
      const value = 'http://example.org/topics/feed'

      expect(getMainFeedUrl(value, [homeland])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(anyHostPageCases)('should read %s as the %s page on any host', (value, key, params) => {
      const options = { isAnyHost: true }
      const page: UrlMatch<string, UrlRow> | undefined = homeland.pages.readUrl(value, options)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      const options = { isAnyHost: true }

      expect(homeland.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.com/Topics/node12'
      const options = { isAnyHost: true }
      const page = homeland.pages.readUrl(value, options)

      expect(page?.key).toBe('node')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgeAnyHostPageCases)(
        'should read %s as the %s page on any host',
        (value, key, params) => {
          const options = { isAnyHost: true }
          const page: UrlMatch<string, UrlRow> | undefined = homeland.pages.readUrl(value, options)

          expect(page?.key).toBe(key)
          expect(page?.values).toEqual(params)
        },
      )
    })
  })
})
