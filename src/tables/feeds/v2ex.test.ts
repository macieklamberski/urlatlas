import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
import { v2ex } from './v2ex.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.v2ex.com/feed/markdown.xml', { key: 'v2ex:node', format: 'atom' }],
  ['https://www.v2ex.com/feed/designer.xml', { key: 'v2ex:node', format: 'atom' }],
  ['https://www.v2ex.com/feed/programmer.json', { key: 'v2ex:node', format: 'json' }],
  ['https://www.v2ex.com/feed/member/bob1993.xml', { key: 'v2ex:member' }],
  ['https://www.v2ex.com/feed/member/alicelucky.xml', { key: 'v2ex:member' }],
  ['https://www.v2ex.com/feed/tab/qna.xml', { key: 'v2ex:tab' }],
  ['https://www.v2ex.com/feed/tab/apple.xml', { key: 'v2ex:tab' }],
  ['https://www.v2ex.com/index.xml', { key: 'v2ex:index' }],
  ['http://www.v2ex.com/index.xml', { key: 'v2ex:index' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://v2ex.com/feed/markdown.xml', { key: 'v2ex:node', format: 'atom' }],
  ['https://v2ex.com/feed/member/alicelucky.xml', { key: 'v2ex:member' }],
  ['https://v2ex.com/feed/tab/qna.xml', { key: 'v2ex:tab' }],
  ['https://v2ex.com/index.xml', { key: 'v2ex:index' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://www.v2ex.com/index.xml', 'http://www.v2ex.com/index.xml'],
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

const feedLeftAloneUrls = ['https://v2ex.com/member/alicelucky', 'https://example.com/index.xml']

describe('v2ex', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(v2ex, [value, expected], false)
    })

    it('should return undefined for a feed path with a third segment', () => {
      const value = 'https://www.v2ex.com/feed/member/alicelucky/extra.xml'

      expect(v2ex.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a node feed path without the extension', () => {
      const value = 'https://www.v2ex.com/feed/markdown'

      expect(v2ex.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a node feed path without a node', () => {
      const value = 'https://www.v2ex.com/feed/.xml'

      expect(v2ex.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a member page', () => {
      const value = 'https://www.v2ex.com/member/alicelucky'

      expect(v2ex.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a node page', () => {
      const value = 'https://www.v2ex.com/go/markdown'

      expect(v2ex.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the home page', () => {
      const value = 'https://www.v2ex.com/'

      expect(v2ex.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the index feed on another subdomain', () => {
      const value = 'https://cdn.v2ex.com/index.xml'

      expect(v2ex.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/feed/member/alicelucky.xml'

      expect(v2ex.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(v2ex, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a node', () => {
      const value = { node: 'markdown' }
      const expected = 'https://www.v2ex.com/feed/markdown.xml'

      expect(v2ex.getFeedUrl('node', { values: value })).toBe(expected)
    })

    it('should build the JSON feed of a node', () => {
      const value = { node: 'programmer' }
      const expected = 'https://www.v2ex.com/feed/programmer.json'

      expect(v2ex.getFeedUrl('node', { values: value, format: 'json' })).toBe(expected)
    })

    it('should build the feed of a member', () => {
      const value = { username: 'bob1993' }
      const expected = 'https://www.v2ex.com/feed/member/bob1993.xml'

      expect(v2ex.getFeedUrl('member', { values: value })).toBe(expected)
    })

    it('should build the feed of a tab', () => {
      const value = { tab: 'qna' }
      const expected = 'https://www.v2ex.com/feed/tab/qna.xml'

      expect(v2ex.getFeedUrl('tab', { values: value })).toBe(expected)
    })

    it('should build the index feed', () => {
      const expected = 'https://www.v2ex.com/index.xml'

      expect(v2ex.getFeedUrl('index')).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a member with its hint', () => {
      const value = { username: 'bob1993' }
      const expected: FeedEntry = {
        uri: 'https://www.v2ex.com/feed/member/bob1993.xml',
        hint: { key: 'v2ex:member' },
      }

      expect(v2ex.getFeedEntry('member', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(v2ex, [value, expected], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(v2ex.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(v2ex, [value, expected], true)
      })
    })
  })
})
