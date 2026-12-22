import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedHint, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { atypon } from './atypon.js'
import type { EmbedMainUrlCase, FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import {
  expectFeedHint,
  expectMainFeedUrl,
  expectMainUrl,
  expectRead,
  expectSchemeRead,
} from './cases.js'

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

const pageCases: Array<PageCase> = [
  [
    'https://www.tandfonline.com/toc/rjhr20/current',
    'journal',
    { host: 'www.tandfonline.com', code: 'rjhr20', scheme: 'https' },
  ],
  ['https://onlinelibrary.wiley.com/journal/15214095', 'wiley-journal', { code: '15214095' }],
  [
    'https://dl.acm.org/toc/tog/current',
    'journal',
    { host: 'dl.acm.org', code: 'tog', scheme: 'https' },
  ],
  [
    'https://www.science.org/journal/science',
    'journal',
    { host: 'www.science.org', code: 'science', scheme: 'https' },
  ],
  [
    'https://www.tandfonline.com/loi/tprs20',
    'journal',
    { host: 'www.tandfonline.com', code: 'tprs20', scheme: 'https' },
  ],
  ['https://onlinelibrary.wiley.com/toc/15406261/2025/80/1', 'wiley-journal', { code: '15406261' }],
  [
    'https://www.tandfonline.com/journals/tprs20',
    'journal',
    { host: 'www.tandfonline.com', code: 'tprs20', scheme: 'https' },
  ],
  [
    'https://journals.sagepub.com/home/asr',
    'journal',
    { host: 'journals.sagepub.com', code: 'asr', scheme: 'https' },
  ],
  [
    'https://www.tandfonline.com/toc/tprs20/current',
    'journal',
    { host: 'www.tandfonline.com', code: 'tprs20', scheme: 'https' },
  ],
  ['https://onlinelibrary.wiley.com/journal/15406261', 'wiley-journal', { code: '15406261' }],
  ['http://onlinelibrary.wiley.com/journal/15406261', 'wiley-journal', { code: '15406261' }],
  [
    'http://www.tandfonline.com/toc/tprs20/current',
    'journal',
    { host: 'www.tandfonline.com', code: 'tprs20', scheme: 'http' },
  ],
  [
    'https://onlinelibrary.wiley.com/feed/15214095/most-recent',
    'wiley-journal',
    { code: '15214095' },
  ],
  [
    'https://onlinelibrary.wiley.com/feed/15214095/most-cited',
    'wiley-journal',
    { code: '15214095' },
  ],
  [
    'https://onlinelibrary.wiley.com/action/showFeed?type=etoc&feed=rss&jc=15214095',
    'wiley-journal',
    { code: '15214095' },
  ],
  [
    'https://onlinelibrary.wiley.com/action/showFeed/feed?type=etoc&jc=15214095',
    'wiley-journal',
    { code: '15214095' },
  ],
  [
    'https://onlinelibrary.wiley.com/action/showMostCitedArticlesFeed?journalCode=15214095',
    'wiley-journal',
    { code: '15214095' },
  ],
  [
    'https://dl.acm.org/action/showFeed?type=etoc&feed=rss&jc=tog',
    'journal',
    { code: 'tog', scheme: 'https', host: 'dl.acm.org' },
  ],
  [
    'https://dl.acm.org/action/showFeed?type=axatoc&feed=rss&jc=tog',
    'journal',
    { code: 'tog', scheme: 'https', host: 'dl.acm.org' },
  ],
  [
    'https://dl.acm.org/action/showFeed/feed?type=etoc&jc=tog',
    'journal',
    { code: 'tog', scheme: 'https', host: 'dl.acm.org' },
  ],
  [
    'https://www.tandfonline.com/feed/rss/rjhr20',
    'journal',
    { host: 'www.tandfonline.com', code: 'rjhr20', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://www.nejm.org/TOC/evid/current',
    'journal',
    { host: 'www.nejm.org', code: 'evid', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.science.org/',
  'https://example.com/toc/rjhr20/current',
  'https://dl.acm.org/doi/10.1145/3592433',
  'https://dl.acm.org/toc/',
  'https://dl.acm.org/journals',
  'https://www.science.org',
  'https://example.com/toc/tog/current',
  'https://example.com/',
  'https://dl.acm.org/doi/10.1145/3290605.3300233',
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://onlinelibrary.wiley.com/action/showFeed?type=etoc&feed=rss&jc=15406261',
    'https://onlinelibrary.wiley.com/toc/15406261',
  ],
  [
    'https://onlinelibrary.wiley.com/action/showFeed/feed?type=etoc&jc=15406261',
    'https://onlinelibrary.wiley.com/toc/15406261',
  ],
  [
    'https://onlinelibrary.wiley.com/action/showFeed?type=axatoc&feed=rss&jc=15406261',
    'https://onlinelibrary.wiley.com/toc/15406261',
  ],
  [
    'https://onlinelibrary.wiley.com/action/showFeed/feed?type=axatoc&jc=15406261',
    'https://onlinelibrary.wiley.com/toc/15406261',
  ],
  ['https://dl.acm.org/action/showFeed?type=etoc&feed=rss&jc=tog', 'https://dl.acm.org/toc/tog'],
  ['https://dl.acm.org/action/showFeed/feed?type=etoc&jc=tog', 'https://dl.acm.org/toc/tog'],
  ['https://dl.acm.org/action/showFeed?type=axatoc&feed=rss&jc=tog', 'https://dl.acm.org/toc/tog'],
  ['https://dl.acm.org/action/showFeed/feed?type=axatoc&jc=tog', 'https://dl.acm.org/toc/tog'],
]

describe('atypon', () => {
  describe('hosts', () => {
    it('should list the journal hosts', () => {
      const expected = {
        exact: [
          'ascelibrary.org',
          'dl.acm.org',
          'epubs.siam.org',
          'journals.sagepub.com',
          'onlinelibrary.wiley.com',
          'pubsonline.informs.org',
          'www.healthaffairs.org',
          'www.journals.uchicago.edu',
          'www.liebertpub.com',
          'www.nejm.org',
          'www.science.org',
          'www.tandfonline.com',
        ],
      }

      expect(atypon.hosts).toEqual(expected)
    })
  })

  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(atypon, [value, expected], false)
    })

    it.each(feedHostCases)('should return the RSS 1.0 journal hint of %s', (value) => {
      expectFeedHint(atypon, [value, { key: 'atypon:journal', format: 'rdf' }], false)
    })

    it('should return undefined for a journal page', () => {
      const value = 'https://www.tandfonline.com/toc/example/current'

      expect(atypon.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a most cited feed outside Wiley', () => {
      const value = 'https://www.tandfonline.com/feed/example/most-cited'

      expect(atypon.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a most recent feed outside Wiley', () => {
      const value = 'https://www.tandfonline.com/feed/example/most-recent'

      expect(atypon.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the short journal feed outside Taylor & Francis', () => {
      const value = 'https://www.science.org/feed/rss/example'

      expect(atypon.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a journal feed without its feed parameter', () => {
      const value = 'https://www.tandfonline.com/action/showFeed?type=etoc&jc=example'

      expect(atypon.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed of a type no row has', () => {
      const value = 'https://www.tandfonline.com/action/showFeed?type=other&feed=rss&jc=example'

      expect(atypon.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a journal feed on another host', () => {
      const value = 'https://example.com/action/showFeed?type=etoc&feed=rss&jc=example'

      expect(atypon.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return the hint of a journal code with an underscore', () => {
      const value = 'https://www.tandfonline.com/action/showFeed?type=etoc&feed=rss&jc=tprs_20'
      const expected: FeedHint = { key: 'atypon:journal', format: 'rdf' }

      expect(atypon.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a journal code with a hyphen', () => {
      const value = 'https://www.tandfonline.com/action/showFeed?type=etoc&feed=rss&jc=tprs-20'

      expect(atypon.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a journal code with a dot in the most cited feed', () => {
      const value = 'https://onlinelibrary.wiley.com/feed/1234.5678/most-cited'

      expect(atypon.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS journal feed on Wiley', () => {
      const value = { code: '12345678' }
      const expected = 'https://onlinelibrary.wiley.com/feed/12345678/most-recent'

      expect(atypon.feeds.getFeedUrl('journal', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the most cited feed on Wiley', () => {
      const value = { code: '12345678' }
      const expected = 'https://onlinelibrary.wiley.com/feed/12345678/most-cited'

      expect(atypon.feeds.getFeedUrl('most-cited', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should return undefined for a journal code with a hyphen', () => {
      const value = { code: 'tprs-20' }
      const feedUrl = atypon.feeds.getFeedUrl('most-cited', { values: value, format: 'rss' })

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

      expect(atypon.feeds.getFeedSpellings('journal', { values: value, format: 'rss' })).toEqual(
        expected,
      )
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

      expect(atypon.feeds.getFeedSpellings('most-cited', { values: value, format: 'rss' })).toEqual(
        expected,
      )
    })
  })

  describe('forSite', () => {
    it('should build the RSS 1.0 journal feed on the host of a page', () => {
      const value = 'https://www.tandfonline.com/toc/example/current'
      const params = { code: 'example' }
      const expected = 'https://www.tandfonline.com/action/showFeed?type=etoc&feed=rss&jc=example'
      const feedUrl = atypon.feeds
        .forSite(value)
        ?.getFeedUrl('journal', { values: params, format: 'rdf' })

      expect(feedUrl).toBe(expected)
    })

    it('should keep the http scheme of a page in the RSS 1.0 journal feed', () => {
      const value = 'http://www.tandfonline.com/toc/example/current'
      const params = { code: 'example' }
      const expected = 'http://www.tandfonline.com/action/showFeed?type=etoc&feed=rss&jc=example'
      const feedUrl = atypon.feeds
        .forSite(value)
        ?.getFeedUrl('journal', { values: params, format: 'rdf' })

      expect(feedUrl).toBe(expected)
    })

    it('should build the RSS journal feed over http for an http Wiley page', () => {
      const value = 'http://onlinelibrary.wiley.com/journal/12345678'
      const params = { code: '12345678' }
      const expected = 'http://onlinelibrary.wiley.com/feed/12345678/most-recent'
      const feedUrl = atypon.feeds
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
      const aheadOfPrint = atypon.feeds
        .forSite(value)
        ?.getFeedEntry('ahead-of-print', { values: params, format: 'rdf' })

      expect(aheadOfPrint).toEqual(expected)
    })

    it('should keep the http scheme of a Wiley page in the ahead of print feed', () => {
      const value = 'http://onlinelibrary.wiley.com/journal/12345678'
      const params = { code: '12345678' }
      const expected =
        'http://onlinelibrary.wiley.com/action/showFeed?type=axatoc&feed=rss&jc=12345678'
      const feedUrl = atypon.feeds
        .forSite(value)
        ?.getFeedUrl('ahead-of-print', { values: params, format: 'rdf' })

      expect(feedUrl).toBe(expected)
    })

    it('should build the feed of a search with its query encoded', () => {
      const value = 'https://dl.acm.org/journal/example'
      const params = { query: '&AllField=example search' }
      const expected =
        'https://dl.acm.org/action/showFeed?type=search&feed=rss&query=%26AllField=example%20search'
      const feedUrl = atypon.feeds
        .forSite(value)
        ?.getFeedUrl('search', { values: params, format: 'rdf' })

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
      const feedUrl = atypon.feeds.forSite(value)?.getFeedUrl('topic', { values: params })

      expect(feedUrl).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(atypon, [value, expected], false)
    })

    it('should keep a journal feed already on its main URL', () => {
      const value = 'https://www.science.org/action/showFeed?type=etoc&feed=rss&jc=example'

      expect(getMainFeedUrl(value, [atypon])).toBe(value)
    })

    it('should keep a Taylor & Francis journal feed, whose spelling writes its host, as it is', () => {
      const value = 'https://www.tandfonline.com/feed/rss/example'

      expect(getMainFeedUrl(value, [atypon])).toBe(value)
    })

    it('should keep an ahead of print feed over http', () => {
      const value = 'http://www.science.org/action/showFeed?type=axatoc&feed=rss&jc=example'

      expect(getMainFeedUrl(value, [atypon])).toBe(value)
    })

    it('should return undefined for a most cited feed outside Wiley', () => {
      const value = 'https://www.tandfonline.com/feed/example/most-cited'

      expect(getMainFeedUrl(value, [atypon])).toBeUndefined()
    })

    it('should return undefined for a journal code with a hyphen', () => {
      const value = 'https://www.science.org/action/showFeed/feed?jc=tprs-20&type=etoc'

      expect(getMainFeedUrl(value, [atypon])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
      expectMainUrl(atypon.pages, [value, expected], false)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(atypon.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(atypon.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://onlinelibrary.wiley.com/Journal/15214095'
      const page = atypon.pages.readUrl(value)

      expect(page?.key).toBe('wiley-journal')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(atypon.pages, [value, key, params], true)
      })
    })
  })
})
