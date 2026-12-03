import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { v2ex } from './v2ex.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.v2ex.com/feed/markdown.xml', { key: 'v2ex:node' }],
  ['https://www.v2ex.com/feed/designer.xml', { key: 'v2ex:node' }],
  ['https://www.v2ex.com/feed/member/bob1993.xml', { key: 'v2ex:member' }],
  ['https://www.v2ex.com/feed/member/alicelucky.xml', { key: 'v2ex:member' }],
  ['https://www.v2ex.com/feed/tab/qna.xml', { key: 'v2ex:tab' }],
  ['https://www.v2ex.com/feed/tab/apple.xml', { key: 'v2ex:tab' }],
  ['https://www.v2ex.com/index.xml', { key: 'v2ex:index' }],
  ['http://www.v2ex.com/index.xml', { key: 'v2ex:index' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://v2ex.com/feed/markdown.xml', { key: 'v2ex:node' }],
  ['https://v2ex.com/feed/member/alicelucky.xml', { key: 'v2ex:member' }],
  ['https://v2ex.com/feed/tab/qna.xml', { key: 'v2ex:tab' }],
  ['https://v2ex.com/index.xml', { key: 'v2ex:index' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://www.v2ex.com/index.xml', 'https://www.v2ex.com/index.xml'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://v2ex.com/feed/markdown.xml', 'https://www.v2ex.com/feed/markdown.xml'],
  [
    'https://v2ex.com/feed/member/alicelucky.xml',
    'https://www.v2ex.com/feed/member/alicelucky.xml',
  ],
  ['https://v2ex.com/feed/tab/qna.xml', 'https://www.v2ex.com/feed/tab/qna.xml'],
  ['https://v2ex.com/index.xml', 'https://www.v2ex.com/index.xml'],
]

const feedMainUrls = [
  'https://www.v2ex.com/feed/markdown.xml',
  'https://www.v2ex.com/feed/member/bob1993.xml',
  'https://www.v2ex.com/feed/tab/qna.xml',
  'https://www.v2ex.com/index.xml',
]

const feedLeftAloneUrls = ['https://v2ex.com/member/alicelucky', 'https://example.com/index.xml']

const pageCases: Array<PageCase> = [
  ['https://www.v2ex.com/go/Python', 'node', { node: 'Python' }],
  ['https://www.v2ex.com/member/Alice', 'member', { username: 'Alice' }],
  ['https://www.v2ex.com/?tab=tech', 'tab', { tab: 'tech' }],
  ['https://www.v2ex.com/', 'home', {}],
  ['https://www.v2ex.com/t/123456', 'home', {}],
  ['https://www.v2ex.com/go/programmer', 'node', { node: 'programmer' }],
  ['https://www.v2ex.com/member/alice', 'member', { username: 'alice' }],
  ['https://www.v2ex.com/?tab=TECH', 'tab', { tab: 'TECH' }],
  ['https://www.v2ex.com/t/12345?tab=tech', 'tab', { tab: 'tech' }],
  ['https://www.v2ex.com/?tab=tech%2Fnews', 'tab', { tab: 'tech/news' }],
  ['https://www.v2ex.com/?tab=..%5C..%5Cmember%5Cfoo', 'tab', { tab: '..\\..\\member\\foo' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://v2ex.com/', 'home', {}],
  ['https://www.v2ex.com/Member/alice', 'member', { username: 'alice' }],
]

const refusedPageValues: Array<string> = [
  'https://example.com/go/python',
  'https://example.com',
  'https://example.com/',
  'not-a-url',
]

describe('v2ex', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = v2ex.feeds.readUrl(value)

      expect(v2ex.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a feed path with a third segment', () => {
      const value = 'https://www.v2ex.com/feed/member/alicelucky/extra.xml'

      expect(v2ex.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a node feed path without the extension', () => {
      const value = 'https://www.v2ex.com/feed/markdown'

      expect(v2ex.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a node feed path without a node', () => {
      const value = 'https://www.v2ex.com/feed/.xml'

      expect(v2ex.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a member page', () => {
      const value = 'https://www.v2ex.com/member/alicelucky'

      expect(v2ex.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a node page', () => {
      const value = 'https://www.v2ex.com/go/markdown'

      expect(v2ex.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the home page', () => {
      const value = 'https://www.v2ex.com/'

      expect(v2ex.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the index feed on another subdomain', () => {
      const value = 'https://cdn.v2ex.com/index.xml'

      expect(v2ex.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/feed/member/alicelucky.xml'

      expect(v2ex.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(v2ex.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a node', () => {
      const value = { node: 'markdown' }
      const expected = 'https://www.v2ex.com/feed/markdown.xml'

      expect(v2ex.feeds.getFeedUrl('node', { values: value })).toBe(expected)
    })

    it('should encode a space and a slash in a node', () => {
      const value = { node: 'a b/c' }
      const expected = 'https://www.v2ex.com/feed/a%20b%2Fc.xml'

      expect(v2ex.feeds.getFeedUrl('node', { values: value })).toBe(expected)
    })

    it('should return undefined for the node feed without a node', () => {
      const value = {}

      expect(v2ex.feeds.getFeedUrl('node', { values: value })).toBeUndefined()
    })

    it('should build the feed of a member', () => {
      const value = { username: 'bob1993' }
      const expected = 'https://www.v2ex.com/feed/member/bob1993.xml'

      expect(v2ex.feeds.getFeedUrl('member', { values: value })).toBe(expected)
    })

    it('should encode a space in a username', () => {
      const value = { username: 'bob 1993' }
      const expected = 'https://www.v2ex.com/feed/member/bob%201993.xml'

      expect(v2ex.feeds.getFeedUrl('member', { values: value })).toBe(expected)
    })

    it('should return undefined for the member feed without a username', () => {
      const value = {}

      expect(v2ex.feeds.getFeedUrl('member', { values: value })).toBeUndefined()
    })

    it('should build the feed of a tab', () => {
      const value = { tab: 'qna' }
      const expected = 'https://www.v2ex.com/feed/tab/qna.xml'

      expect(v2ex.feeds.getFeedUrl('tab', { values: value })).toBe(expected)
    })

    it('should return undefined for the tab feed without a tab', () => {
      const value = {}

      expect(v2ex.feeds.getFeedUrl('tab', { values: value })).toBeUndefined()
    })

    it('should build the index feed', () => {
      const expected = 'https://www.v2ex.com/index.xml'

      expect(v2ex.feeds.getFeedUrl('index')).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a member with its hint', () => {
      const value = { username: 'bob1993' }
      const expected: FeedEntry = {
        uri: 'https://www.v2ex.com/feed/member/bob1993.xml',
        hint: { key: 'v2ex:member' },
      }

      expect(v2ex.feeds.getFeedEntry('member', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = v2ex.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [v2ex])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = v2ex.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [v2ex])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [v2ex])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [v2ex])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://www.v2ex.com/Go/programmer'
      const expected = 'node'
      const page = v2ex.pages.readUrl(value)

      expect(page?.key).toBe(expected)
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = v2ex.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(v2ex.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = v2ex.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
