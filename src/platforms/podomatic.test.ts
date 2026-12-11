import { describe, expect, it } from 'bun:test'
import type { FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectRead } from './cases.js'
import { podomatic } from './podomatic.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example-show.podomatic.com/rss2.xml', { key: 'podomatic:show' }],
  ['http://example-show.podomatic.com/rss2.xml', { key: 'podomatic:show' }],
  ['https://example-show.podomatic.com/archive/rss2.xml', { key: 'podomatic:show' }],
]

const feedMainUrls = [
  'https://example-show.podomatic.com/rss2.xml',
  'http://example-show.podomatic.com/rss2.xml',
]

const feedLeftAloneUrls = ['https://www.podomatic.com/rss2.xml', 'https://example.com/rss2.xml']

const pageCases: Array<PageCase> = [
  [
    'https://example-show.podomatic.com/',
    'podcast',
    { show: 'example-show', domain: 'podomatic.com', scheme: 'https' },
  ],
  [
    'http://example-show.podomatic.com/',
    'podcast',
    { show: 'example-show', domain: 'podomatic.com', scheme: 'http' },
  ],
  [
    'https://www.podomatic.com/podcasts/example-show',
    'podcast',
    { show: 'example-show', scheme: 'https' },
  ],
  [
    'https://www.podomatic.com/podcasts/alice@example.org',
    'podcast',
    { show: 'alice@example.org', scheme: 'https' },
  ],
  [
    'https://www.podomatic.com/podcasts/Example-Show',
    'podcast',
    { show: 'Example-Show', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://www.podomatic.com/Podcasts/example-show',
    'podcast',
    { show: 'example-show', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.example.podomatic.com/',
  'https://www.podomatic.com/podcasts',
  'https://example.com/podcasts/example-show',
  'not-a-url',
]

describe('podomatic', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(podomatic, [value, expected], false)
    })

    it('should return undefined for a show page', () => {
      const value = 'https://example-show.podomatic.com/'

      expect(podomatic.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another feed file on a show subdomain', () => {
      const value = 'https://example-show.podomatic.com/rss.xml'

      expect(podomatic.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a directory page of a show', () => {
      const value = 'https://www.podomatic.com/podcasts/example-show'

      expect(podomatic.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the www host', () => {
      const value = 'https://www.podomatic.com/rss2.xml'

      expect(podomatic.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex domain', () => {
      const value = 'https://podomatic.com/rss2.xml'

      expect(podomatic.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a nested subdomain', () => {
      const value = 'https://blog.example-show.podomatic.com/rss2.xml'

      expect(podomatic.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/rss2.xml'

      expect(podomatic.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of the show a directory page names', () => {
      const page = podomatic.pages.readUrl('https://www.podomatic.com/podcasts/example-show')
      const feedUrl = podomatic.feeds.getFeedUrl('show', { values: page?.values })
      const expected = 'https://example-show.podomatic.com/rss2.xml'

      expect(feedUrl).toBe(expected)
    })

    it('should write a capitalized show in lowercase on its subdomain', () => {
      const value = {
        scheme: 'https',
        show: 'Example-Show',
      }
      const expected = 'https://example-show.podomatic.com/rss2.xml'

      expect(podomatic.feeds.getFeedUrl('show', { values: value })).toBe(expected)
    })

    it('should build the show feed on the subdomain of a show page', () => {
      const value = 'https://example-show.podomatic.com/'
      const expected = 'https://example-show.podomatic.com/rss2.xml'
      const pageFeeds = podomatic.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('show')).toBe(expected)
    })

    it('should keep the scheme of an http show page', () => {
      const value = 'http://example-show.podomatic.com/'
      const expected = 'http://example-show.podomatic.com/rss2.xml'
      const pageFeeds = podomatic.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('show')).toBe(expected)
    })

    it('should build the show feed on a given host from a directory page', () => {
      const value = 'https://www.podomatic.com/podcasts/example-show'
      const params = { host: 'example-show.podomatic.com' }
      const expected = 'https://example-show.podomatic.com/rss2.xml'
      const pageFeeds = podomatic.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('show', { values: params })).toBe(expected)
    })

    it('should build the show feed on the subdomain of a show label', () => {
      const value = {
        scheme: 'https',
        show: 'example-show',
      }
      const expected = 'https://example-show.podomatic.com/rss2.xml'

      expect(podomatic.feeds.getFeedUrl('show', { values: value })).toBe(expected)
    })

    it('should return undefined for a show label that holds a URL delimiter', () => {
      const value = {
        scheme: 'https',
        show: 'alice@example.org',
      }

      expect(podomatic.feeds.getFeedUrl('show', { values: value })).toBeUndefined()
    })

    it('should return undefined for the show feed without a page', () => {
      expect(podomatic.feeds.getFeedUrl('show')).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the show feed and its archive spelling', () => {
      const value = 'https://example-show.podomatic.com/'
      const expected: FeedSpellings = {
        uri: [
          'https://example-show.podomatic.com/rss2.xml',
          'https://example-show.podomatic.com/archive/rss2.xml',
        ],
        hint: { key: 'podomatic:show' },
      }
      const pageFeeds = podomatic.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('show')).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should return undefined for a URL that does not parse', () => {
      const value = 'not-a-url'

      expect(podomatic.feeds.forSite(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should write an archive feed as the show feed', () => {
      const value = 'https://example-show.podomatic.com/archive/rss2.xml'
      const expected = 'https://example-show.podomatic.com/rss2.xml'

      expect(getMainFeedUrl(value, [podomatic])).toBe(expected)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(podomatic, [value, value], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [podomatic])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(podomatic.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(podomatic.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://www.podomatic.com/Podcasts/example-show'
      const page = podomatic.pages.readUrl(value)

      expect(page?.key).toBe('podcast')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(podomatic.pages, [value, key, params], true)
      })
    })
  })
})
