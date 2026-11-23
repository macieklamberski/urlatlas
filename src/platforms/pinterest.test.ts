import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { pinterest } from './pinterest.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.pinterest.com/alice/feed.rss', { key: 'pinterest:pins' }],
  ['https://pinterest.com/alice/feed.rss', { key: 'pinterest:pins' }],
  ['http://www.pinterest.com/alice/feed.rss', { key: 'pinterest:pins' }],
  ['https://uk.pinterest.com/alice/feed.rss', { key: 'pinterest:pins' }],
  ['https://www.pinterest.com/alice/garden-ideas.rss', { key: 'pinterest:board' }],
  ['https://www.pinterest.com/alice/caf%C3%A9.rss', { key: 'pinterest:board' }],
  ['https://pinterest.com/alice/garden-ideas.rss', { key: 'pinterest:board' }],
  ['https://uk.pinterest.com/alice/garden-ideas.rss', { key: 'pinterest:board' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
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

const pageCases: Array<PageCase> = [
  [
    'https://www.pinterest.com/nasa',
    'user',
    { host: 'www.pinterest.com', username: 'nasa', scheme: 'https' },
  ],
  [
    'https://www.pinterest.com/nasa/',
    'user',
    { host: 'www.pinterest.com', username: 'nasa', scheme: 'https' },
  ],
  [
    'https://pinterest.com/nasa',
    'user',
    { host: 'pinterest.com', username: 'nasa', scheme: 'https' },
  ],
  [
    'https://uk.pinterest.com/nasa/',
    'user',
    { host: 'uk.pinterest.com', username: 'nasa', scheme: 'https' },
  ],
  [
    'https://www.pinterest.com/nasa/pins',
    'tab',
    { host: 'www.pinterest.com', username: 'nasa', tail: ['pins'], scheme: 'https' },
  ],
  [
    'https://www.pinterest.com/nasa/boards',
    'tab',
    { host: 'www.pinterest.com', username: 'nasa', tail: ['boards'], scheme: 'https' },
  ],
  [
    'https://www.pinterest.com/nasa/_saved',
    'tab',
    { host: 'www.pinterest.com', username: 'nasa', tail: ['_saved'], scheme: 'https' },
  ],
  [
    'https://www.pinterest.com/nasa/_created',
    'tab',
    { host: 'www.pinterest.com', username: 'nasa', tail: ['_created'], scheme: 'https' },
  ],
  [
    'https://www.pinterest.com/nasa/followers',
    'tab',
    { host: 'www.pinterest.com', username: 'nasa', tail: ['followers'], scheme: 'https' },
  ],
  [
    'https://www.pinterest.com/nasa/following',
    'tab',
    { host: 'www.pinterest.com', username: 'nasa', tail: ['following'], scheme: 'https' },
  ],
  [
    'https://www.pinterest.com/nasa/Pins',
    'tab',
    { host: 'www.pinterest.com', username: 'nasa', tail: ['Pins'], scheme: 'https' },
  ],
  [
    'https://www.pinterest.com/nasa/mars',
    'board',
    { host: 'www.pinterest.com', username: 'nasa', board: 'mars', scheme: 'https' },
  ],
  [
    'https://www.pinterest.com/nasa/space-exploration/',
    'board',
    { host: 'www.pinterest.com', username: 'nasa', board: 'space-exploration', scheme: 'https' },
  ],
  [
    'https://www.pinterest.com/nasa/mars/rovers',
    'board',
    {
      host: 'www.pinterest.com',
      username: 'nasa',
      board: 'mars',
      tail: ['rovers'],
      scheme: 'https',
    },
  ],
  [
    'http://www.pinterest.com/nasa',
    'user',
    { host: 'www.pinterest.com', username: 'nasa', scheme: 'http' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.pinterest.co.uk/nasa/',
  'https://pinterest.de/nasa/',
  'https://pinterest.ai/nasa',
  'https://help.pinterest.com/nasa/',
  'https://www.pinterest.com/',
  'https://pin.it/abc123',
  'https://www.pinterest.com/robots.txt',
  'https://example.com/pinterest',
  'not-a-url',
]

describe('pinterest', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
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
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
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

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = pinterest.pages.read(value)

      expect(page?.key).toBe(key)
      expect(page?.params).toEqual(params)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(pinterest.pages.read(value)).toBeUndefined()
    })
  })
})
