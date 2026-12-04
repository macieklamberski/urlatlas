import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { art19 } from './art19.js'
import type {
  FeedClaimCase,
  FeedMainUrlCase,
  PageCase,
  PlayerCase,
  PlayerMainUrlCase,
} from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectMainUrl, expectRead } from './cases.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://rss.art19.com/alice-show', { key: 'art19:show' }],
  ['http://rss.art19.com/alice-show', { key: 'art19:show' }],
  ['https://rss.art19.com/01234567-89ab-4cde-8f01-23456789abcd', { key: 'art19:show' }],
  ['https://rss.art19.com/Bob-Health-Show', { key: 'art19:show' }],
  ['https://rss.art19.com/alternate_feeds/user/example-show/abc123', { key: 'art19:private' }],
  ['http://rss.art19.com/alternate_feeds/user/example-show/abc123', { key: 'art19:private' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://rss.art19.com/alice-show', 'https://rss.art19.com/alice-show'],
  [
    'http://rss.art19.com/alternate_feeds/user/example-show/abc123',
    'https://rss.art19.com/alternate_feeds/user/example-show/abc123',
  ],
]

const pageCases: Array<PageCase> = [
  ['https://art19.com/shows/my-show', 'show', { slug: 'my-show' }],
  ['https://art19.com/shows/example-show', 'show', { slug: 'example-show' }],
  ['https://art19.com/shows/example-show/episodes/abc123', 'show', { slug: 'example-show' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.art19.com/shows/example-show', 'show', { slug: 'example-show' }],
  ['https://www.art19.com/Shows/my-show', 'show', { slug: 'my-show' }],
  ['https://art19.com/Shows/example-show', 'show', { slug: 'example-show' }],
]

const refusedPageValues: Array<string> = [
  'https://art19.com/shows/58dacbdc-646e-4585-9914-19c3de11d1ba',
  'https://art19.com/',
  'https://example.com/shows/my-show',
  'https://example.com/shows/example-show',
  'https://example.com/',
  'not-a-url',
]

const playerCases: Array<PlayerCase> = [
  [
    'https://art19.com/shows/broadcast-dialogue/episodes/949de556-7d25-406a-8a27-9823364183bd/embed',
    'episode',
    { show: 'broadcast-dialogue', episode: '949de556-7d25-406a-8a27-9823364183bd' },
  ],
  [
    'https://art19.com/shows/broadcast-dialogue/episodes/949DE556-7D25-406A-8A27-9823364183BD/embed',
    'episode',
    { show: 'broadcast-dialogue', episode: '949DE556-7D25-406A-8A27-9823364183BD' },
  ],
  [
    'https://www.art19.com/shows/58dacbdc-646e-4585-9914-19c3de11d1ba/episodes/667d066a-45eb-4526-9338-1e5a9f6aa180/embed?type=micro',
    'episode',
    {
      host: 'www.art19.com',
      show: '58dacbdc-646e-4585-9914-19c3de11d1ba',
      episode: '667d066a-45eb-4526-9338-1e5a9f6aa180',
      scheme: 'https',
    },
  ],
  ['http://art19.com/shows/broadcast-dialogue/embed', 'show', { show: 'broadcast-dialogue' }],
  [
    'https://art19.com/shows/58dacbdc-646e-4585-9914-19c3de11d1ba/embed',
    'show',
    { show: '58dacbdc-646e-4585-9914-19c3de11d1ba' },
  ],
  [
    'https://art19.com/shows/broadcast-dialogue/episodes/949de556-7d25-406a-8a27-9823364183bd',
    'episode',
    {
      host: 'art19.com',
      show: 'broadcast-dialogue',
      episode: '949de556-7d25-406a-8a27-9823364183bd',
      scheme: 'https',
    },
  ],
  [
    'https://art19.com/shows/broadcast-dialogue',
    'show',
    { host: 'art19.com', show: 'broadcast-dialogue', scheme: 'https' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://art19.com/shows/broadcast-dialogue/episodes/949de556-7d25-406a-8a27-9823364183bd/embed/?theme=dark-blue',
    'episode',
    { show: 'broadcast-dialogue', episode: '949de556-7d25-406a-8a27-9823364183bd' },
  ],
  [
    'https://art19.com/SHOWS/broadcast-dialogue/EPISODES/949de556-7d25-406a-8a27-9823364183bd/EMBED',
    'episode',
    { show: 'broadcast-dialogue', episode: '949de556-7d25-406a-8a27-9823364183bd' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://art19.com/shows/broadcast-dialogue/episodes',
  'https://art19.com/shows/broadcast-dialogue/episodes/949de556-7d25-406a-8a27-9823364183bd/extra',
  'https://art19.com/shows/broadcast-dialogue/embed/extra',
  'https://art19.com/x/shows/broadcast-dialogue/embed',
  'https://art19.com/shows/broadcast-dialogue/x/949de556-7d25-406a-8a27-9823364183bd/embed',
  'https://rss.art19.com/episodes/949de556-7d25-406a-8a27-9823364183bd.mp3',
  'https://example.com/shows/broadcast-dialogue/embed',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://art19.com/shows/broadcast-dialogue/episodes/949de556-7d25-406a-8a27-9823364183bd/embed?theme=dark-blue',
    'https://art19.com/shows/broadcast-dialogue/episodes/949de556-7d25-406a-8a27-9823364183bd/embed',
  ],
  [
    'https://www.art19.com/shows/58dacbdc-646e-4585-9914-19c3de11d1ba/episodes/667d066a-45eb-4526-9338-1e5a9f6aa180/embed?type=micro',
    'https://art19.com/shows/58dacbdc-646e-4585-9914-19c3de11d1ba/episodes/667d066a-45eb-4526-9338-1e5a9f6aa180/embed',
  ],
  [
    'http://art19.com/shows/broadcast-dialogue/embed',
    'https://art19.com/shows/broadcast-dialogue/embed',
  ],
  [
    'https://www.art19.com/shows/broadcast-dialogue/episodes/949de556-7d25-406a-8a27-9823364183bd',
    'https://art19.com/shows/broadcast-dialogue/episodes/949de556-7d25-406a-8a27-9823364183bd/embed',
  ],
  [
    'https://art19.com/shows/58dacbdc-646e-4585-9914-19c3de11d1ba',
    'https://art19.com/shows/58dacbdc-646e-4585-9914-19c3de11d1ba/embed',
  ],
  [
    'https://art19.com/shows/broadcast-dialogue/episodes/949DE556-7D25-406A-8A27-9823364183BD/embed',
    'https://art19.com/shows/broadcast-dialogue/episodes/949DE556-7D25-406A-8A27-9823364183BD/embed',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://art19.com/shows/broadcast-dialogue/episodes/949de556-7d25-406a-8a27-9823364183bd/embed/?theme=dark-blue',
    'https://art19.com/shows/broadcast-dialogue/episodes/949de556-7d25-406a-8a27-9823364183bd/embed',
  ],
  [
    'https://art19.com/SHOWS/broadcast-dialogue/EPISODES/949de556-7d25-406a-8a27-9823364183bd/EMBED',
    'https://art19.com/shows/broadcast-dialogue/episodes/949de556-7d25-406a-8a27-9823364183bd/embed',
  ],
]

describe('art19', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(art19, [value, expected], false)
    })

    it('should return undefined for the feed host root', () => {
      const value = 'https://rss.art19.com/'

      expect(art19.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a show page', () => {
      const value = 'https://art19.com/shows/alice-show'

      expect(art19.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a slug on the page host', () => {
      const value = 'https://art19.com/alice-show'

      expect(art19.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a show feed', () => {
      const value = 'https://rss.art19.com/alice-show/episodes'

      expect(art19.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a private feed without a token', () => {
      const value = 'https://rss.art19.com/alternate_feeds/user/example-show'

      expect(art19.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a private feed', () => {
      const value = 'https://rss.art19.com/alternate_feeds/user/example-show/abc123/episodes'

      expect(art19.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/alice-show'

      expect(art19.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a show', () => {
      const value = { slug: 'alice-show' }
      const expected = 'https://rss.art19.com/alice-show'

      expect(art19.feeds.getFeedUrl('show', { values: value })).toBe(expected)
    })

    it('should build the feed of a show under its uuid', () => {
      const value = { slug: '01234567-89ab-4cde-8f01-23456789abcd' }
      const expected = 'https://rss.art19.com/01234567-89ab-4cde-8f01-23456789abcd'

      expect(art19.feeds.getFeedUrl('show', { values: value })).toBe(expected)
    })

    it('should return undefined for the show feed without a slug', () => {
      const value = {}

      expect(art19.feeds.getFeedUrl('show', { values: value })).toBeUndefined()
    })

    it('should build the private feed of a show', () => {
      const value = {
        slug: 'example-show',
        token: 'abc123',
      }
      const expected = 'https://rss.art19.com/alternate_feeds/user/example-show/abc123'

      expect(art19.feeds.getFeedUrl('private', { values: value })).toBe(expected)
    })

    it('should return undefined for the private feed without a token', () => {
      const value = { slug: 'example-show' }

      expect(art19.feeds.getFeedUrl('private', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a show with its hint', () => {
      const value = { slug: 'alice-show' }
      const expected: FeedEntry = {
        uri: 'https://rss.art19.com/alice-show',
        hint: { key: 'art19:show' },
      }

      expect(art19.feeds.getFeedEntry('show', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(art19, [value, expected], false)
    })

    it('should keep a show feed already on its main URL', () => {
      const value = 'https://rss.art19.com/alice-show'

      expect(getMainFeedUrl(value, [art19])).toBe(value)
    })

    it('should keep a show feed with a capitalized slug', () => {
      const value = 'https://rss.art19.com/Bob-Health-Show'

      expect(getMainFeedUrl(value, [art19])).toBe(value)
    })

    it('should keep a private feed already on its main URL', () => {
      const value = 'https://rss.art19.com/alternate_feeds/user/example-show/abc123'

      expect(getMainFeedUrl(value, [art19])).toBe(value)
    })

    it('should return undefined for a show page', () => {
      const value = 'https://art19.com/shows/alice-show'

      expect(getMainFeedUrl(value, [art19])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(art19.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(art19.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://art19.com/Shows/my-show'
      const page = art19.pages.readUrl(value)

      expect(page?.key).toBe('show')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(art19.pages, [value, key, params], true)
      })
    })
  })

  describe('embeds', () => {
    it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(art19.embeds, [value, key, params], false)
    })

    it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
      expect(art19.embeds.readUrl(value)).toBeUndefined()
    })

    it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(art19.embeds, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
        expectRead(art19.embeds, [value, key, params], true)
      })

      it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainUrl(art19.embeds, [value, expected], true)
      })
    })
  })
})
