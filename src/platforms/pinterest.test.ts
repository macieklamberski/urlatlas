import { describe, expect, it } from 'bun:test'
import type { FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { EmbedMainUrlCase, FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectMainUrl, expectRead } from './cases.js'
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

const pageCases: Array<PageCase> = [
  [
    'https://www.pinterest.com/nasa',
    'user',
    { host: 'www.pinterest.com', username: 'nasa', scheme: 'https' },
  ],
  [
    'https://pinterest.com/nasa',
    'user',
    { host: 'pinterest.com', username: 'nasa', scheme: 'https' },
  ],
  [
    'https://www.pinterest.com/nasa/pins',
    'user',
    { host: 'www.pinterest.com', username: 'nasa', scheme: 'https' },
  ],
  [
    'https://www.pinterest.com/nasa/boards',
    'user',
    { host: 'www.pinterest.com', username: 'nasa', scheme: 'https' },
  ],
  [
    'https://www.pinterest.com/nasa/_saved',
    'user',
    { host: 'www.pinterest.com', username: 'nasa', scheme: 'https' },
  ],
  [
    'https://www.pinterest.com/nasa/_created',
    'user',
    { host: 'www.pinterest.com', username: 'nasa', scheme: 'https' },
  ],
  [
    'https://www.pinterest.com/nasa/followers',
    'user',
    { host: 'www.pinterest.com', username: 'nasa', scheme: 'https' },
  ],
  [
    'https://www.pinterest.com/nasa/following',
    'user',
    { host: 'www.pinterest.com', username: 'nasa', scheme: 'https' },
  ],
  [
    'https://www.pinterest.com/nasa/Pins',
    'board',
    { host: 'www.pinterest.com', username: 'nasa', board: 'Pins', scheme: 'https' },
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
      scheme: 'https',
    },
  ],
  [
    'http://www.pinterest.com/nasa',
    'user',
    { host: 'www.pinterest.com', username: 'nasa', scheme: 'http' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://www.pinterest.com/nasa/',
    'user',
    { host: 'www.pinterest.com', username: 'nasa', scheme: 'https' },
  ],
  [
    'https://uk.pinterest.com/nasa/',
    'user',
    { host: 'uk.pinterest.com', username: 'nasa', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://pinterest.ai/nasa',
  'https://help.pinterest.com/nasa/',
  'https://www.pinterest.com/',
  'https://pin.it/abc123',
  'https://www.pinterest.com/robots.txt',
  'https://example.com/pinterest',
  'https://uk.pinterest.de/nasa/',
  'https://pinterest.co.uk.example.com/nasa/',
]

const countryHosts: Array<string> = [
  'www.pinterest.at',
  'www.pinterest.be',
  'www.pinterest.ca',
  'www.pinterest.ch',
  'www.pinterest.cl',
  'www.pinterest.co',
  'www.pinterest.co.at',
  'www.pinterest.co.in',
  'www.pinterest.co.kr',
  'www.pinterest.co.nz',
  'www.pinterest.co.uk',
  'www.pinterest.com.au',
  'www.pinterest.com.bo',
  'www.pinterest.com.ec',
  'www.pinterest.com.mx',
  'www.pinterest.com.pe',
  'www.pinterest.com.py',
  'www.pinterest.com.uy',
  'www.pinterest.com.vn',
  'www.pinterest.de',
  'www.pinterest.dk',
  'www.pinterest.ec',
  'www.pinterest.es',
  'www.pinterest.fr',
  'www.pinterest.hu',
  'www.pinterest.id',
  'www.pinterest.ie',
  'www.pinterest.in',
  'www.pinterest.info',
  'www.pinterest.it',
  'www.pinterest.jp',
  'www.pinterest.kr',
  'www.pinterest.mx',
  'www.pinterest.nl',
  'www.pinterest.nz',
  'www.pinterest.pe',
  'www.pinterest.ph',
  'www.pinterest.pt',
  'www.pinterest.ru',
  'www.pinterest.se',
  'www.pinterest.th',
  'www.pinterest.tw',
  'www.pinterest.uk',
  'www.pinterest.vn',
  'pinterest.de',
  'pinterest.co.uk',
]

const feedPageCases: Array<PageCase> = [
  [
    'https://www.pinterest.com/alice/feed.rss',
    'user',
    {
      host: 'www.pinterest.com',
      username: 'alice',
      scheme: 'https',
    },
  ],
  [
    'https://www.pinterest.com/alice/recipes.rss',
    'board',
    {
      host: 'www.pinterest.com',
      username: 'alice',
      board: 'recipes',
      scheme: 'https',
    },
  ],
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.pinterest.com/alice/feed.rss', 'https://www.pinterest.com/alice'],
  ['https://www.pinterest.com/alice/recipes.rss', 'https://www.pinterest.com/alice/recipes'],
]

describe('pinterest', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(pinterest, [value, expected], false)
    })

    it('should return undefined for a feed on a subdomain that is no country label', () => {
      const value = 'https://help.pinterest.com/alice/feed.rss'

      expect(pinterest.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return the pins hint of a feed on a country domain', () => {
      const value = 'https://www.pinterest.co.uk/alice/feed.rss'
      const expected: FeedHint = { key: 'pinterest:pins' }

      expect(pinterest.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the board hint of a feed on a country domain', () => {
      const value = 'https://pinterest.de/alice/garden-ideas.rss'
      const expected: FeedHint = { key: 'pinterest:board' }

      expect(pinterest.feeds.getFeedHint(value)).toEqual(expected)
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

      expect(pinterest.feeds.getFeedUrl('pins', { values: value })).toBe(expected)
    })

    it('should build the feed of a board', () => {
      const value = {
        username: 'alice',
        board: 'garden-ideas',
      }
      const expected = 'https://www.pinterest.com/alice/garden-ideas.rss'

      expect(pinterest.feeds.getFeedUrl('board', { values: value })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(pinterest, [value, expected], false)
    })

    it('should keep a pins feed already on www over https', () => {
      const value = 'https://www.pinterest.com/alice/feed.rss'

      expect(getMainFeedUrl(value, [pinterest])).toBe(value)
    })

    it('should keep a board feed already on www over https', () => {
      const value = 'https://www.pinterest.com/alice/garden-ideas.rss'

      expect(getMainFeedUrl(value, [pinterest])).toBe(value)
    })

    it('should return undefined for a feed on a subdomain that is no country label', () => {
      const value = 'https://help.pinterest.com/alice/feed.rss'

      expect(getMainFeedUrl(value, [pinterest])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(pinterest, [value, expected], true)
      })
    })
  })

  describe('pages', () => {
    it.each(feedPageCases)('should read the feed %s as the %s page', (value, key, params) => {
      expectRead(pinterest.pages, [value, key, params], false)
    })

    it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
      expectMainUrl(pinterest.pages, [value, expected], false)
    })

    it.each(countryHosts)('should read a profile on %s', (host) => {
      const value = `https://${host}/nasa`

      expectRead(
        pinterest.pages,
        [value, 'user', { host, username: 'nasa', scheme: 'https' }],
        false,
      )
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(pinterest.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(pinterest.pages.readUrl(value)).toBeUndefined()
    })

    it('should build the profile, not a tab, for a user', () => {
      const value = {
        scheme: 'https',
        host: 'www.pinterest.com',
        username: 'alice',
      }
      const expected = 'https://www.pinterest.com/alice'

      expect(pinterest.pages.buildUrl('user', value)).toBe(expected)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(pinterest.pages, [value, key, params], true)
      })
    })
  })
})
