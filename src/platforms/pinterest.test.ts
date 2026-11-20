import { describe, expect, it } from 'bun:test'
import type { FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { pinterest } from './pinterest.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://www.pinterest.com/alice/feed.rss', { key: 'pinterest:pins' }],
  ['https://pinterest.com/alice/feed.rss', { key: 'pinterest:pins' }],
  ['http://www.pinterest.com/alice/feed.rss', { key: 'pinterest:pins' }],
  ['https://uk.pinterest.com/alice/feed.rss', { key: 'pinterest:pins' }],
  ['https://www.pinterest.com/alice/garden-ideas.rss', { key: 'pinterest:board' }],
  ['https://www.pinterest.com/alice/caf%C3%A9.rss', { key: 'pinterest:board' }],
  ['https://pinterest.com/alice/garden-ideas.rss', { key: 'pinterest:board' }],
  ['https://uk.pinterest.com/alice/garden-ideas.rss', { key: 'pinterest:board' }],
]

const mainUrlCases: Array<[string, string]> = [
  ['https://pinterest.com/alice/feed.rss', 'https://www.pinterest.com/alice/feed.rss'],
  ['http://www.pinterest.com/alice/feed.rss', 'https://www.pinterest.com/alice/feed.rss'],
  ['https://uk.pinterest.com/alice/feed.rss', 'https://www.pinterest.com/alice/feed.rss'],
  [
    'https://pinterest.com/alice/garden-ideas.rss',
    'https://www.pinterest.com/alice/garden-ideas.rss',
  ],
  [
    'https://uk.pinterest.com/alice/garden-ideas.rss',
    'https://www.pinterest.com/alice/garden-ideas.rss',
  ],
  [
    'http://uk.pinterest.com/alice/garden-ideas.rss',
    'https://www.pinterest.com/alice/garden-ideas.rss',
  ],
]

describe('pinterest', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(pinterest.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a feed on a subdomain that is no country label', () => {
      const value = 'https://help.pinterest.com/alice/feed.rss'

      expect(pinterest.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a country domain', () => {
      const value = 'https://www.pinterest.co.uk/alice/feed.rss'

      expect(pinterest.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a board page', () => {
      const value = 'https://www.pinterest.com/alice/garden-ideas'

      expect(pinterest.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://www.pinterest.com/alice/'

      expect(pinterest.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path below a board', () => {
      const value = 'https://www.pinterest.com/alice/garden-ideas/herbs.rss'

      expect(pinterest.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path without a username', () => {
      const value = 'https://www.pinterest.com/feed.rss'

      expect(pinterest.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a pins feed path on another host', () => {
      const value = 'https://example.com/alice/feed.rss'

      expect(pinterest.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path under a profile tab', () => {
      const value = 'https://www.pinterest.com/alice/_saved.rss'

      expect(pinterest.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the pins feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://www.pinterest.com/alice/feed.rss'

      expect(pinterest.feeds.getFeedUrl('pins', value)).toBe(expected)
    })

    it('should return undefined for the pins feed without a username', () => {
      const value = {}

      expect(pinterest.feeds.getFeedUrl('pins', value)).toBeUndefined()
    })

    it('should build the feed of a board', () => {
      const value = {
        username: 'alice',
        board: 'garden-ideas',
      }
      const expected = 'https://www.pinterest.com/alice/garden-ideas.rss'

      expect(pinterest.feeds.getFeedUrl('board', value)).toBe(expected)
    })

    it('should encode a non-ASCII board name', () => {
      const value = {
        username: 'alice',
        board: 'café',
      }
      const expected = 'https://www.pinterest.com/alice/caf%C3%A9.rss'

      expect(pinterest.feeds.getFeedUrl('board', value)).toBe(expected)
    })

    it('should return undefined for the board feed without a board', () => {
      const value = { username: 'alice' }

      expect(pinterest.feeds.getFeedUrl('board', value)).toBeUndefined()
    })

    it('should return undefined for the board feed of a profile tab', () => {
      const value = {
        username: 'alice',
        board: '_saved',
      }

      expect(pinterest.feeds.getFeedUrl('board', value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(mainUrlCases)('should write %s as its main URL', (value, expected) => {
      expect(getMainFeedUrl(value, [pinterest])).toBe(expected)
    })

    it('should return undefined for a pins feed already on www over https', () => {
      const value = 'https://www.pinterest.com/alice/feed.rss'

      expect(getMainFeedUrl(value, [pinterest])).toBeUndefined()
    })

    it('should return undefined for a board feed already on www over https', () => {
      const value = 'https://www.pinterest.com/alice/garden-ideas.rss'

      expect(getMainFeedUrl(value, [pinterest])).toBeUndefined()
    })

    it('should return undefined for a feed on a subdomain that is no country label', () => {
      const value = 'https://help.pinterest.com/alice/feed.rss'

      expect(getMainFeedUrl(value, [pinterest])).toBeUndefined()
    })

    it('should return undefined for a feed path under a profile tab', () => {
      const value = 'https://uk.pinterest.com/alice/_saved.rss'

      expect(getMainFeedUrl(value, [pinterest])).toBeUndefined()
    })
  })
})
