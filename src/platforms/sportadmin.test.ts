import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { sportadmin } from './sportadmin.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://exampleclub.web.sportadmin.se/rss/?SID=12345', { key: 'sportadmin:team' }],
  ['https://exampleclub.web.sportadmin.se/rss/?SID=12345&SID=12345', { key: 'sportadmin:team' }],
  ['http://exampleclub.web.sportadmin.se/rss/?SID=12345', { key: 'sportadmin:team' }],
  ['https://exampleclub.web.sportadmin.se/rss/', { key: 'sportadmin:news' }],
  ['http://exampleclub.web.sportadmin.se/rss/', { key: 'sportadmin:news' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://exampleclub.web.sportadmin.se/rss?SID=12345', { key: 'sportadmin:team' }],
  ['https://exampleclub.web.sportadmin.se/rss', { key: 'sportadmin:news' }],
]

const feedMainUrls = [
  'https://exampleclub.web.sportadmin.se/rss/?SID=12345',
  'http://exampleclub.web.sportadmin.se/rss/?SID=12345',
  'https://exampleclub.web.sportadmin.se/rss/',
  'http://exampleclub.web.sportadmin.se/rss/',
]

const feedLeftAloneUrls = [
  'https://exampleclub.web.sportadmin.se/start/?ID=2000',
  'https://example.com/rss/',
]

const pageCases: Array<PageCase> = [
  [
    'https://exampleclub.web.sportadmin.se/?SID=1002&platform=WEB',
    'layout',
    { host: 'exampleclub.web.sportadmin.se', sectionId: '1002', layout: 'WEB', scheme: 'https' },
  ],
  [
    'https://exampleclub.web.sportadmin.se/?SID=1002&platform=app',
    'layout',
    { host: 'exampleclub.web.sportadmin.se', sectionId: '1002', layout: 'app', scheme: 'https' },
  ],
  [
    'https://exampleclub.web.sportadmin.se/?SID=1002',
    'section',
    { host: 'exampleclub.web.sportadmin.se', sectionId: '1002', scheme: 'https' },
  ],
  [
    'https://exampleclub.web.sportadmin.se/?SID=1002abc',
    'home',
    { host: 'exampleclub.web.sportadmin.se', scheme: 'https' },
  ],
  [
    'https://exampleclub.web.sportadmin.se/',
    'home',
    { host: 'exampleclub.web.sportadmin.se', scheme: 'https' },
  ],
  [
    'http://exampleclub.web.sportadmin.se',
    'home',
    { host: 'exampleclub.web.sportadmin.se', scheme: 'http' },
  ],
  [
    'https://exampleclub.web.sportadmin.se/start/?ID=2001',
    'club',
    { host: 'exampleclub.web.sportadmin.se', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://exampleclub.web.sportadmin.se/start/?sid=1002',
    'section',
    { host: 'exampleclub.web.sportadmin.se', sectionId: '1002', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.exampleclub.web.sportadmin.se/start/?ID=2001',
  'https://web.sportadmin.se/',
  'https://www.web.sportadmin.se/',
  'https://example.com/?SID=1002',
  'not-a-url',
]

const feedMainUrlCases: Array<FeedMainUrlCase> = []

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://exampleclub.web.sportadmin.se/rss?SID=12345',
    'https://exampleclub.web.sportadmin.se/rss/?SID=12345',
  ],
  ['https://exampleclub.web.sportadmin.se/rss', 'https://exampleclub.web.sportadmin.se/rss/'],
]

describe('sportadmin', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = sportadmin.feeds.readUrl(value)

      expect(sportadmin.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a club page', () => {
      const value = 'https://exampleclub.web.sportadmin.se/start/?ID=2000'

      expect(sportadmin.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a team page', () => {
      const value = 'https://exampleclub.web.sportadmin.se/?SID=12345'

      expect(sportadmin.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below the club feed', () => {
      const value = 'https://exampleclub.web.sportadmin.se/rss/news'

      expect(sportadmin.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex domain', () => {
      const value = 'https://web.sportadmin.se/rss/'

      expect(sportadmin.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a dotted subdomain', () => {
      const value = 'https://alpha.exampleclub.web.sportadmin.se/rss/'

      expect(sportadmin.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a club name directly under sportadmin.se', () => {
      const value = 'https://exampleclub.sportadmin.se/rss/'

      expect(sportadmin.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on another host', () => {
      const value = 'https://example.com/rss/'

      expect(sportadmin.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a word in place of the section id', () => {
      const value = 'https://exampleclub.web.sportadmin.se/rss/?SID=herrlag'

      expect(sportadmin.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(sportadmin.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the team feed of a section of the club a page is on', () => {
      const value = 'https://exampleclub.web.sportadmin.se/start/?ID=2000'
      const params = { sectionId: '12345' }
      const expected = 'https://exampleclub.web.sportadmin.se/rss/?SID=12345'
      const pageFeeds = sportadmin.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('team', { values: params })).toBe(expected)
    })

    it('should build the news feed of the club a page is on', () => {
      const value = 'https://exampleclub.web.sportadmin.se/start/?ID=2000'
      const expected = 'https://exampleclub.web.sportadmin.se/rss/'
      const pageFeeds = sportadmin.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('news')).toBe(expected)
    })

    it('should keep the scheme of an http club', () => {
      const value = 'http://exampleclub.web.sportadmin.se/'
      const expected = 'http://exampleclub.web.sportadmin.se/rss/'
      const pageFeeds = sportadmin.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('news')).toBe(expected)
    })

    it('should return undefined for the team feed without a section', () => {
      const value = 'https://exampleclub.web.sportadmin.se/'
      const params = {}
      const pageFeeds = sportadmin.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('team', { values: params })).toBeUndefined()
    })

    it('should return undefined for a word in place of the section id', () => {
      const value = 'https://exampleclub.web.sportadmin.se/'
      const params = { sectionId: 'herrlag' }
      const pageFeeds = sportadmin.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('team', { values: params })).toBeUndefined()
    })

    it('should return undefined for the news feed without a page', () => {
      expect(sportadmin.feeds.getFeedUrl('news')).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = sportadmin.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [sportadmin])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = sportadmin.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [sportadmin])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [sportadmin])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [sportadmin])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = sportadmin.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(sportadmin.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://exampleclub.web.sportadmin.se/?SID=1002&Platform=WEB'
      const page = sportadmin.pages.readUrl(value)

      expect(page?.key).toBe('layout')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = sportadmin.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
