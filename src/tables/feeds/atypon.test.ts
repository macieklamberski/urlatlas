import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry, FeedHint, FeedSpellings } from '../../types.js'
import { atypon } from './atypon.js'

const feedClaimCases: Array<FeedClaimCase> = [
  [
    'https://www.tandfonline.com/action/showFeed?type=etoc&feed=rss&jc=example',
    { key: 'atypon:journal', format: 'rdf' },
  ],
  [
    'https://www.tandfonline.com/action/showFeed?ai=2a7&feed=rss&jc=example&mi=3dg6fv&type=etoc&ui=0',
    { key: 'atypon:journal', format: 'rdf' },
  ],
  [
    'http://www.tandfonline.com/action/showFeed?type=etoc&feed=rss&jc=example',
    { key: 'atypon:journal', format: 'rdf' },
  ],
  [
    'https://www.science.org/action/showFeed/feed?jc=example&type=etoc',
    { key: 'atypon:journal', format: 'rdf' },
  ],
  ['https://www.tandfonline.com/feed/rss/example', { key: 'atypon:journal', format: 'rdf' }],
  [
    'https://onlinelibrary.wiley.com/action/showFeed?type=etoc&feed=rss&jc=12345678',
    { key: 'atypon:journal', format: 'rss' },
  ],
  [
    'https://onlinelibrary.wiley.com/action/showFeed/feed?type=etoc&jc=12345678',
    { key: 'atypon:journal', format: 'rss' },
  ],
  [
    'https://onlinelibrary.wiley.com/feed/12345678/most-recent',
    { key: 'atypon:journal', format: 'rss' },
  ],
  [
    'https://onlinelibrary.wiley.com/feed/12345678/most-cited',
    { key: 'atypon:most-cited', format: 'rss' },
  ],
  [
    'https://onlinelibrary.wiley.com/action/showMostCitedArticlesFeed?journalCode=12345678',
    { key: 'atypon:most-cited', format: 'rss' },
  ],
  [
    'https://www.science.org/action/showFeed?type=axatoc&feed=rss&jc=example',
    { key: 'atypon:ahead-of-print', format: 'rdf' },
  ],
  [
    'http://www.science.org/action/showFeed?feed=rss&jc=example&type=axatoc',
    { key: 'atypon:ahead-of-print', format: 'rdf' },
  ],
  [
    'https://www.science.org/action/showFeed/feed?jc=example&type=axatoc',
    { key: 'atypon:ahead-of-print', format: 'rdf' },
  ],
  [
    'https://onlinelibrary.wiley.com/action/showFeed?feed=rss&jc=12345678&type=axatoc',
    { key: 'atypon:ahead-of-print', format: 'rdf' },
  ],
  [
    'https://dl.acm.org/action/showFeed?type=search&feed=rss&query=%2526AllField%253Dexample&mi=abc123&ui=0',
    { key: 'atypon:search', format: 'rdf' },
  ],
  [
    'https://dl.acm.org/action/showFeed/feed?mi=abc123&query=%2526AllField%253Dexample&type=search&ui=0',
    { key: 'atypon:search', format: 'rdf' },
  ],
  [
    'https://epubs.siam.org/action/showFeed?type=searchTopic&taxonomyCode=topics&tagCode=topic-example',
    { key: 'atypon:topic' },
  ],
]

const feedHostCases = [
  'https://ascelibrary.org/action/showFeed?type=etoc&feed=rss&jc=example',
  'https://dl.acm.org/action/showFeed?type=etoc&feed=rss&jc=example',
  'https://epubs.siam.org/action/showFeed?type=etoc&feed=rss&jc=example',
  'https://journals.sagepub.com/action/showFeed?type=etoc&feed=rss&jc=example',
  'https://pubsonline.informs.org/action/showFeed?type=etoc&feed=rss&jc=example',
  'https://www.healthaffairs.org/action/showFeed?type=etoc&feed=rss&jc=example',
  'https://www.journals.uchicago.edu/action/showFeed?type=etoc&feed=rss&jc=example',
  'https://www.liebertpub.com/action/showFeed?type=etoc&feed=rss&jc=example',
  'https://www.nejm.org/action/showFeed?type=etoc&feed=rss&jc=example',
  'https://www.science.org/action/showFeed?type=etoc&feed=rss&jc=example',
  'https://www.tandfonline.com/action/showFeed?type=etoc&feed=rss&jc=example',
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://www.science.org/action/showFeed/feed?jc=example&type=etoc',
    'https://www.science.org/action/showFeed?type=etoc&feed=rss&jc=example',
  ],
  [
    'https://onlinelibrary.wiley.com/action/showFeed/feed?type=etoc&jc=12345678',
    'https://onlinelibrary.wiley.com/feed/12345678/most-recent',
  ],
  [
    'https://onlinelibrary.wiley.com/action/showFeed?type=etoc&feed=rss&jc=12345678',
    'https://onlinelibrary.wiley.com/feed/12345678/most-recent',
  ],
  [
    'http://onlinelibrary.wiley.com/action/showFeed?feed=rss&jc=12345678&type=etoc',
    'http://onlinelibrary.wiley.com/feed/12345678/most-recent',
  ],
  [
    'https://onlinelibrary.wiley.com/action/showMostCitedArticlesFeed?journalCode=12345678',
    'https://onlinelibrary.wiley.com/feed/12345678/most-cited',
  ],
  [
    'https://www.science.org/action/showFeed/feed?jc=example&type=axatoc',
    'https://www.science.org/action/showFeed?type=axatoc&feed=rss&jc=example',
  ],
  [
    'https://dl.acm.org/action/showFeed/feed?mi=abc123&query=%2526AllField%253Dexample&type=search&ui=0',
    'https://dl.acm.org/action/showFeed?type=search&feed=rss&query=%2526AllField%253Dexample&mi=abc123&ui=0',
  ],
  [
    'https://www.tandfonline.com/action/showFeed?type=etoc&feed=rss&jc=example',
    'https://www.tandfonline.com/action/showFeed?type=etoc&feed=rss&jc=example',
  ],
]

describe('atypon', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(atypon, [value, expected], false)
    })

    it.each(feedHostCases)('should return the RSS 1.0 journal hint of %s', (value) => {
      expectFeedHint(atypon, [value, { key: 'atypon:journal', format: 'rdf' }], false)
    })

    it('should return undefined for a journal page', () => {
      const value = 'https://www.tandfonline.com/toc/example/current'

      expect(atypon.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a most cited feed outside Wiley', () => {
      const value = 'https://www.tandfonline.com/feed/example/most-cited'

      expect(atypon.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a most recent feed outside Wiley', () => {
      const value = 'https://www.tandfonline.com/feed/example/most-recent'

      expect(atypon.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the short journal feed outside Taylor & Francis', () => {
      const value = 'https://www.science.org/feed/rss/example'

      expect(atypon.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a journal feed without its feed parameter', () => {
      const value = 'https://www.tandfonline.com/action/showFeed?type=etoc&jc=example'

      expect(atypon.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed of a type no row has', () => {
      const value = 'https://www.tandfonline.com/action/showFeed?type=other&feed=rss&jc=example'

      expect(atypon.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a journal feed on another host', () => {
      const value = 'https://example.com/action/showFeed?type=etoc&feed=rss&jc=example'

      expect(atypon.getFeedHint(value)).toBeUndefined()
    })

    it('should return the hint of a journal code with an underscore', () => {
      const value = 'https://www.tandfonline.com/action/showFeed?type=etoc&feed=rss&jc=tprs_20'
      const expected: FeedHint = { key: 'atypon:journal', format: 'rdf' }

      expect(atypon.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a journal code with a hyphen', () => {
      const value = 'https://www.tandfonline.com/action/showFeed?type=etoc&feed=rss&jc=tprs-20'

      expect(atypon.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a journal code with a dot in the most cited feed', () => {
      const value = 'https://onlinelibrary.wiley.com/feed/1234.5678/most-cited'

      expect(atypon.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS journal feed on Wiley', () => {
      const value = { code: '12345678' }
      const expected = 'https://onlinelibrary.wiley.com/feed/12345678/most-recent'

      expect(atypon.getFeedUrl('journal', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the most cited feed on Wiley', () => {
      const value = { code: '12345678' }
      const expected = 'https://onlinelibrary.wiley.com/feed/12345678/most-cited'

      expect(atypon.getFeedUrl('most-cited', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should return undefined for a journal code with a hyphen', () => {
      const value = { code: 'tprs-20' }
      const feedUrl = atypon.getFeedUrl('most-cited', { values: value, format: 'rss' })

      expect(feedUrl).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the Wiley journal feed under each of its spellings', () => {
      const value = { code: '12345678' }
      const expected: FeedSpellings = {
        uri: [
          'https://onlinelibrary.wiley.com/feed/12345678/most-recent',
          'https://onlinelibrary.wiley.com/action/showFeed?type=etoc&feed=rss&jc=12345678',
          'https://onlinelibrary.wiley.com/action/showFeed/feed?type=etoc&jc=12345678',
        ],
        hint: { key: 'atypon:journal', format: 'rss' },
      }

      expect(atypon.getFeedSpellings('journal', { values: value, format: 'rss' })).toEqual(expected)
    })

    it('should return the most cited feed under each of its spellings', () => {
      const value = { code: '12345678' }
      const expected: FeedSpellings = {
        uri: [
          'https://onlinelibrary.wiley.com/feed/12345678/most-cited',
          'https://onlinelibrary.wiley.com/action/showMostCitedArticlesFeed?journalCode=12345678',
        ],
        hint: { key: 'atypon:most-cited', format: 'rss' },
      }

      expect(atypon.getFeedSpellings('most-cited', { values: value, format: 'rss' })).toEqual(
        expected,
      )
    })
  })

  describe('forSite', () => {
    it('should build the RSS 1.0 journal feed on the host of a page', () => {
      const value = 'https://www.tandfonline.com/toc/example/current'
      const params = { code: 'example' }
      const expected = 'https://www.tandfonline.com/action/showFeed?type=etoc&feed=rss&jc=example'
      const feedUrl = atypon
        .forSite(value)
        ?.getFeedUrl('journal', { values: params, format: 'rdf' })

      expect(feedUrl).toBe(expected)
    })

    it('should keep the http scheme of a page in the RSS 1.0 journal feed', () => {
      const value = 'http://www.tandfonline.com/toc/example/current'
      const params = { code: 'example' }
      const expected = 'http://www.tandfonline.com/action/showFeed?type=etoc&feed=rss&jc=example'
      const feedUrl = atypon
        .forSite(value)
        ?.getFeedUrl('journal', { values: params, format: 'rdf' })

      expect(feedUrl).toBe(expected)
    })

    it('should build the RSS journal feed over http for an http Wiley page', () => {
      const value = 'http://onlinelibrary.wiley.com/journal/12345678'
      const params = { code: '12345678' }
      const expected = 'http://onlinelibrary.wiley.com/feed/12345678/most-recent'
      const feedUrl = atypon
        .forSite(value)
        ?.getFeedUrl('journal', { values: params, format: 'rss' })

      expect(feedUrl).toBe(expected)
    })

    it('should build the ahead of print feed on the host of a page', () => {
      const value = 'https://www.science.org/toc/example/current'
      const params = { code: 'example' }
      const expected: FeedEntry = {
        uri: 'https://www.science.org/action/showFeed?type=axatoc&feed=rss&jc=example',
        hint: { key: 'atypon:ahead-of-print', format: 'rdf' },
      }
      const aheadOfPrint = atypon
        .forSite(value)
        ?.getFeedEntry('ahead-of-print', { values: params, format: 'rdf' })

      expect(aheadOfPrint).toEqual(expected)
    })

    it('should keep the http scheme of a Wiley page in the ahead of print feed', () => {
      const value = 'http://onlinelibrary.wiley.com/journal/12345678'
      const params = { code: '12345678' }
      const expected =
        'http://onlinelibrary.wiley.com/action/showFeed?type=axatoc&feed=rss&jc=12345678'
      const feedUrl = atypon
        .forSite(value)
        ?.getFeedUrl('ahead-of-print', { values: params, format: 'rdf' })

      expect(feedUrl).toBe(expected)
    })

    it('should build the feed of a search with its query encoded', () => {
      const value = 'https://dl.acm.org/journal/example'
      const params = { query: '&AllField=example search' }
      const expected =
        'https://dl.acm.org/action/showFeed?type=search&feed=rss&query=%26AllField=example%20search'
      const feedUrl = atypon.forSite(value)?.getFeedUrl('search', { values: params, format: 'rdf' })

      expect(feedUrl).toBe(expected)
    })

    it('should build the feed of a topic', () => {
      const value = 'https://epubs.siam.org/journal/example'
      const params = {
        taxonomy: 'topics',
        tag: 'topic-example',
      }
      const expected =
        'https://epubs.siam.org/action/showFeed?type=searchTopic&taxonomyCode=topics&tagCode=topic-example'
      const feedUrl = atypon.forSite(value)?.getFeedUrl('topic', { values: params })

      expect(feedUrl).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(atypon, [value, expected], false)
    })

    it('should keep a journal feed already on its main URL', () => {
      const value = 'https://www.science.org/action/showFeed?type=etoc&feed=rss&jc=example'

      expect(atypon.getMainFeedUrl(value)).toBe(value)
    })

    it('should keep a Taylor & Francis journal feed, whose spelling writes its host, as it is', () => {
      const value = 'https://www.tandfonline.com/feed/rss/example'

      expect(atypon.getMainFeedUrl(value)).toBe(value)
    })

    it('should keep an ahead of print feed over http', () => {
      const value = 'http://www.science.org/action/showFeed?type=axatoc&feed=rss&jc=example'

      expect(atypon.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for a most cited feed outside Wiley', () => {
      const value = 'https://www.tandfonline.com/feed/example/most-cited'

      expect(atypon.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a journal code with a hyphen', () => {
      const value = 'https://www.science.org/action/showFeed/feed?jc=tprs-20&type=etoc'

      expect(atypon.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
