import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedHint } from '../../types.js'
import { pinterest } from './pinterest.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.pinterest.com/alice/feed.rss', { key: 'pinterest:pins' }],
  ['http://www.pinterest.com/alice/feed.rss', { key: 'pinterest:pins' }],
  ['https://uk.pinterest.com/alice/feed.rss', { key: 'pinterest:pins' }],
  ['https://www.pinterest.com/alice/garden-ideas.rss', { key: 'pinterest:board' }],
  ['https://www.pinterest.com/alice/caf%C3%A9.rss', { key: 'pinterest:board' }],
  ['https://uk.pinterest.com/alice/garden-ideas.rss', { key: 'pinterest:board' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://pinterest.com/alice/feed.rss', { key: 'pinterest:pins' }],
  ['https://pinterest.com/alice/garden-ideas.rss', { key: 'pinterest:board' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://www.pinterest.com/alice/feed.rss', 'http://www.pinterest.com/alice/feed.rss'],
  ['https://uk.pinterest.com/alice/feed.rss', 'https://www.pinterest.com/alice/feed.rss'],
  [
    'https://uk.pinterest.com/alice/garden-ideas.rss',
    'https://www.pinterest.com/alice/garden-ideas.rss',
  ],
  [
    'http://uk.pinterest.com/alice/garden-ideas.rss',
    'http://www.pinterest.com/alice/garden-ideas.rss',
  ],
  ['https://www.pinterest.co.uk/alice/feed.rss', 'https://www.pinterest.com/alice/feed.rss'],
  [
    'https://pinterest.de/alice/garden-ideas.rss',
    'https://www.pinterest.com/alice/garden-ideas.rss',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://pinterest.com/alice/feed.rss', 'https://www.pinterest.com/alice/feed.rss'],
  [
    'https://pinterest.com/alice/garden-ideas.rss',
    'https://www.pinterest.com/alice/garden-ideas.rss',
  ],
]

describe('pinterest', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(pinterest, [value, expected], false)
    })

    it('should return undefined for a feed on a subdomain that is no country label', () => {
      const value = 'https://help.pinterest.com/alice/feed.rss'

      expect(pinterest.getFeedHint(value)).toBeUndefined()
    })

    it('should return the pins hint of a feed on a country domain', () => {
      const value = 'https://www.pinterest.co.uk/alice/feed.rss'
      const expected: FeedHint = { key: 'pinterest:pins' }

      expect(pinterest.getFeedHint(value)).toEqual(expected)
    })

    it('should return the board hint of a feed on a country domain', () => {
      const value = 'https://pinterest.de/alice/garden-ideas.rss'
      const expected: FeedHint = { key: 'pinterest:board' }

      expect(pinterest.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a board page', () => {
      const value = 'https://www.pinterest.com/alice/garden-ideas'

      expect(pinterest.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://www.pinterest.com/alice/'

      expect(pinterest.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path below a board', () => {
      const value = 'https://www.pinterest.com/alice/garden-ideas/herbs.rss'

      expect(pinterest.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path without a username', () => {
      const value = 'https://www.pinterest.com/feed.rss'

      expect(pinterest.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a pins feed path on another host', () => {
      const value = 'https://example.com/alice/feed.rss'

      expect(pinterest.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(pinterest, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the pins feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://www.pinterest.com/alice/feed.rss'

      expect(pinterest.getFeedUrl('pins', { values: value })).toBe(expected)
    })

    it('should build the feed of a board', () => {
      const value = {
        username: 'alice',
        board: 'garden-ideas',
      }
      const expected = 'https://www.pinterest.com/alice/garden-ideas.rss'

      expect(pinterest.getFeedUrl('board', { values: value })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(pinterest, [value, expected], false)
    })

    it('should keep a pins feed already on www over https', () => {
      const value = 'https://www.pinterest.com/alice/feed.rss'

      expect(pinterest.getMainFeedUrl(value)).toBe(value)
    })

    it('should keep a board feed already on www over https', () => {
      const value = 'https://www.pinterest.com/alice/garden-ideas.rss'

      expect(pinterest.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for a feed on a subdomain that is no country label', () => {
      const value = 'https://help.pinterest.com/alice/feed.rss'

      expect(pinterest.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(pinterest, [value, expected], true)
      })
    })
  })
})
