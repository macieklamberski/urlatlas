import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { laget } from './laget.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.laget.se/ExempelIF/Home/NewsRss', { key: 'laget:news' }],
  ['http://www.laget.se/ExempelIF/Home/NewsRss', { key: 'laget:news' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://laget.se/ExempelIF/Home/NewsRss', { key: 'laget:news' }],
  ['http://laget.se/ExempelIF-P14/Home/NewsRss', { key: 'laget:news' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://www.laget.se/ExempelIF/Home/NewsRss', 'https://www.laget.se/ExempelIF/Home/NewsRss'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://laget.se/ExempelIF/Home/NewsRss', 'https://www.laget.se/ExempelIF/Home/NewsRss'],
  ['http://laget.se/ExempelIF-P14/Home/NewsRss', 'https://www.laget.se/ExempelIF-P14/Home/NewsRss'],
]

const feedLeftAloneUrls = ['https://www.laget.se/exempelif/home/newsrss/']

const pageCases: Array<PageCase> = [
  ['https://www.laget.se/ExempelIF', 'team', { team: 'ExempelIF', scheme: 'https' }],
  [
    'https://www.laget.se/ExempelIF-P14/News/1234567/Valkomna-till-traningen',
    'team',
    { team: 'ExempelIF-P14', scheme: 'https' },
  ],
  ['https://www.laget.se/EXEMPELIF_F12/', 'team', { team: 'EXEMPELIF_F12', scheme: 'https' }],
  [
    'https://bloggen.laget.se/exempelif',
    'platform',
    { label: 'bloggen', domain: 'laget.se', scheme: 'https' },
  ],
  ['https://api.laget.se/', 'platform', { label: 'api', domain: 'laget.se', scheme: 'https' }],
  [
    'https://g-content.laget.se/Public/Css/site-blessed-702adedac2.css',
    'asset',
    { label: 'g-content', domain: 'laget.se', scheme: 'https' },
  ],
  [
    'http://b-content.laget.se/Public/Frontend/index-c1d1486059.js',
    'asset',
    { label: 'b-content', domain: 'laget.se', scheme: 'http' },
  ],
]

const edgePageCases: Array<PageCase> = [
  ['https://laget.se/exempelif', 'team', { team: 'exempelif', scheme: 'https' }],
  [
    'https://laget.se/ExempelIF-P14/News/1234567/Valkomna-till-traningen',
    'team',
    { team: 'ExempelIF-P14', scheme: 'https' },
  ],
  ['https://www.laget.se/Price.html', 'platform', { scheme: 'https' }],
  ['https://www.laget.se/Search.html', 'platform', { scheme: 'https' }],
  ['https://www.laget.se/', 'platform', { scheme: 'https' }],
  ['http://laget.se/ExempelIF-P14/Home/NewsRss', 'team', { team: 'ExempelIF-P14', scheme: 'http' }],
  ['http://laget.se/ExempelIF/Home/NewsRss', 'team', { team: 'ExempelIF', scheme: 'http' }],
  [
    'https://www.exempelif.laget.se/exempelif',
    'platform',
    { label: 'exempelif', domain: 'laget.se', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://example.com/exempelif',
  'https://example.com/ExempelIF',
  'https://example.com/',
  'https://www.example.com/News/1234567/Valkomna-till-traningen',
  'http://example.com/News/1234567/Valkomna-till-traningen',
  'not-a-url',
]

describe('laget', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = laget.feeds.readUrl(value)

      expect(laget.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a team page', () => {
      const value = 'https://www.laget.se/ExempelIF'

      expect(laget.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the news feed at the root of the host', () => {
      const value = 'https://www.laget.se/Home/NewsRss'

      expect(laget.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a team feed on a laget.se subdomain', () => {
      const value = 'https://exempelif.laget.se/ExempelIF/Home/NewsRss'

      expect(laget.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the news feed at the root of a laget.se subdomain', () => {
      const value = 'https://exempelif.laget.se/Home/NewsRss'

      expect(laget.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a club feed on its own domain', () => {
      const value = 'https://www.example.com/Home/NewsRss'

      expect(laget.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a team feed path on another host', () => {
      const value = 'https://example.com/ExempelIF/Home/NewsRss'

      expect(laget.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a dot in the team name', () => {
      const value = 'https://www.laget.se/robots.txt/Home/NewsRss'

      expect(laget.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a news feed with its path in lowercase', () => {
      const value = 'https://www.laget.se/exempelif/home/newsrss'

      expect(laget.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(laget.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [laget])).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = laget.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [laget])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a team feed already on www.laget.se over https', () => {
      const value = 'https://www.laget.se/ExempelIF/Home/NewsRss'

      expect(getMainFeedUrl(value, [laget])).toBe(value)
    })

    it('should return undefined for a club feed on its own domain', () => {
      const value = 'http://example.com/Home/NewsRss'

      expect(getMainFeedUrl(value, [laget])).toBeUndefined()
    })

    it('should return undefined for a dot in the team name', () => {
      const value = 'https://laget.se/robots.txt/Home/NewsRss'

      expect(getMainFeedUrl(value, [laget])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [laget])).toBe(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the news feed of a team and keep the case of its name', () => {
      const value = laget.feeds.getFeedUrl('news', { values: { team: 'ExempelIF-P14' } })
      const expected = 'https://www.laget.se/ExempelIF-P14/Home/NewsRss'

      expect(value).toBe(expected)
    })

    it('should encode a space in a team name', () => {
      const value = laget.feeds.getFeedUrl('news', { values: { team: 'Exempel IF' } })
      const expected = 'https://www.laget.se/Exempel%20IF/Home/NewsRss'

      expect(value).toBe(expected)
    })

    it('should return undefined for a news feed without a team or a page', () => {
      const value = laget.feeds.getFeedUrl('news')

      expect(value).toBeUndefined()
    })

    it('should return undefined for a dot in the team name', () => {
      const value = { team: 'robots.txt' }

      expect(laget.feeds.getFeedUrl('news', { values: value })).toBeUndefined()
    })
  })

  describe('forSite', () => {
    it('should build the news feed at the root of a club on its own domain', () => {
      const value = 'https://www.example.com/News/1234567/Valkomna-till-traningen'
      const expected: FeedEntry = {
        uri: 'https://www.example.com/Home/NewsRss',
        hint: { key: 'laget:news' },
      }
      const feed = laget.feeds.forSite(value)?.getFeedEntry('news')

      expect(feed).toEqual(expected)
    })

    it('should keep the http scheme of a club on its own domain', () => {
      const value = 'http://example.com/News/1234567/Valkomna-till-traningen'
      const expected = 'http://example.com/Home/NewsRss'
      const feedUrl = laget.feeds.forSite(value)?.getFeedUrl('news')

      expect(feedUrl).toBe(expected)
    })

    it('should build the team feed on www.laget.se for a team given on any page', () => {
      const value = 'https://www.example.com/News/1234567/Valkomna-till-traningen'
      const expected = 'https://www.laget.se/ExempelIF/Home/NewsRss'
      const feedUrl = laget.feeds
        .forSite(value)
        ?.getFeedUrl('news', { values: { team: 'ExempelIF' } })

      expect(feedUrl).toBe(expected)
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = laget.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(laget.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = laget.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
