import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type {
  FeedClaimCase,
  FeedMainUrlCase,
  PageCase,
  PlayerCase,
  PlayerMainUrlCase,
} from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectMainUrl, expectRead } from './cases.js'
import { podbean } from './podbean.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://feed.podbean.com/carolcast/feed.xml', { key: 'podbean:podcast' }],
  ['http://feed.podbean.com/bobdoors/feed.xml', { key: 'podbean:podcast' }],
  ['https://s3.amazonaws.com/feed.podbean.com/erinnotes/feed.xml', { key: 'podbean:podcast' }],
  ['https://dave1show.podbean.com/feed.xml', { key: 'podbean:podcast' }],
  ['http://dave1show.podbean.com/feed.xml', { key: 'podbean:podcast' }],
  ['https://feed.podbean.com/alice/last1/feed.xml', { key: 'podbean:latest' }],
  ['http://feed.podbean.com/alice/last1/feed.xml', { key: 'podbean:latest' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://feed.podbean.com/bobdoors/feed.xml', 'https://feed.podbean.com/bobdoors/feed.xml'],
  [
    'https://s3.amazonaws.com/feed.podbean.com/erinnotes/feed.xml',
    'https://feed.podbean.com/erinnotes/feed.xml',
  ],
  ['http://feed.podbean.com/alice/last1/feed.xml', 'https://feed.podbean.com/alice/last1/feed.xml'],
  ['http://alice.podbean.com/feed.xml', 'https://feed.podbean.com/alice/feed.xml'],
]

const pageCases: Array<PageCase> = [
  ['https://example.podbean.com/', 'podcast', { show: 'example' }],
  ['https://alice.podbean.com', 'podcast', { show: 'alice' }],
  ['http://alice.podbean.com/e/some-episode', 'podcast', { show: 'alice' }],
  ['https://feed.podbean.com/myshow/feed.xml', 'feedHost', {}],
  ['https://feed.podbean.com', 'feedHost', {}],
]

const refusedPageValues: Array<string> = [
  'https://www.example.podbean.com/',
  'https://podbean.com/',
  'https://www.podbean.com/',
  'https://blog.example.podbean.com/',
  'https://example.com/',
  'not-a-url',
]

const playerCases: Array<PlayerCase> = [
  ['https://www.podbean.com/player-v2/?i=wyvke-1aefb6c-pb', 'episode', { id: 'wyvke-1aefb6c-pb' }],
  [
    'https://www.podbean.com/player-v2/?i=k4xmn-9228ca-pb&from=pb6admin&skin=1',
    'episode',
    { id: 'k4xmn-9228ca-pb' },
  ],
  ['https://www.podbean.com/media/player/yx4hr-f3d1e1', 'episode', { id: 'yx4hr-f3d1e1' }],
  [
    'https://www.podbean.com/media/player/yx4hr-f3d1e1?from=pb6admin',
    'episode',
    { id: 'yx4hr-f3d1e1' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://podbean.com/media/player/yx4hr-f3d1e1', 'episode', { id: 'yx4hr-f3d1e1' }],
  ['https://www.podbean.com/player-v2?i=wyvke-1aefb6c-pb', 'episode', { id: 'wyvke-1aefb6c-pb' }],
  ['https://www.podbean.com/media/player/yx4hr-f3d1e1/', 'episode', { id: 'yx4hr-f3d1e1' }],
]

const refusedPlayerValues: Array<string> = [
  'https://www.podbean.com/media/player/multi?playlist=abc',
  'http://www.podbean.com/media/player/audio/postId/5412166?url=http%3A%2F%2Fthetilehurstend.podbean.com%2Fe%2Fepisode-45%2F',
  'https://www.podbean.com/site/about?i=yx4hr-f3d1e1',
  'https://www.podbean.com/pricing',
  'https://podbean.com.evil.test/media/player/yx4hr-f3d1e1',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.podbean.com/player-v2/?i=wyvke-1aefb6c-pb&share=1&fonts=Arial',
    'https://www.podbean.com/player-v2/?i=wyvke-1aefb6c-pb',
  ],
  [
    'https://www.podbean.com/media/player/yx4hr-f3d1e1?from=pb6admin&download=1',
    'https://www.podbean.com/player-v2/?i=yx4hr-f3d1e1',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://podbean.com/player-v2/?i=wyvke-1aefb6c-pb',
    'https://www.podbean.com/player-v2/?i=wyvke-1aefb6c-pb',
  ],
  [
    'https://www.podbean.com/media/player/yx4hr-f3d1e1/',
    'https://www.podbean.com/player-v2/?i=yx4hr-f3d1e1',
  ],
]

describe('podbean', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(podbean, [value, expected], false)
    })

    it('should return undefined for a show page', () => {
      const value = 'https://carolcast.podbean.com/'

      expect(podbean.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a show path on the feed host without the feed file', () => {
      const value = 'https://feed.podbean.com/carolcast/'

      expect(podbean.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed cut to another count of episodes', () => {
      const value = 'https://feed.podbean.com/alice/last2/feed.xml'

      expect(podbean.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path below a show on a show subdomain', () => {
      const value = 'https://dave1show.podbean.com/carolcast/feed.xml'

      expect(podbean.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path in another S3 bucket', () => {
      const value = 'https://s3.amazonaws.com/other-bucket/erinnotes/feed.xml'

      expect(podbean.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the www host', () => {
      const value = 'https://www.podbean.com/feed.xml'

      expect(podbean.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex domain', () => {
      const value = 'https://podbean.com/feed.xml'

      expect(podbean.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a nested subdomain', () => {
      const value = 'https://blog.example.podbean.com/feed.xml'

      expect(podbean.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/carolcast/feed.xml'

      expect(podbean.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the podcast feed of a show', () => {
      const value = { show: 'alice' }
      const expected = 'https://feed.podbean.com/alice/feed.xml'

      expect(podbean.feeds.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should build the latest episode feed of a show', () => {
      const value = { show: 'alice' }
      const expected = 'https://feed.podbean.com/alice/last1/feed.xml'

      expect(podbean.feeds.getFeedUrl('latest', { values: value })).toBe(expected)
    })

    it('should build the podcast feed on the feed host from a show page', () => {
      const value = 'https://alice.podbean.com/e/some-episode'
      const params = { show: 'alice' }
      const expected = 'https://feed.podbean.com/alice/feed.xml'
      const pageFeeds = podbean.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('podcast', { values: params })).toBe(expected)
    })

    it('should return undefined for the podcast feed without a show', () => {
      const value = {}

      expect(podbean.feeds.getFeedUrl('podcast', { values: value })).toBeUndefined()
    })

    it('should return undefined for the latest episode feed without a show', () => {
      const value = {}

      expect(podbean.feeds.getFeedUrl('latest', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the podcast feed on the feed host and in its S3 bucket', () => {
      const value = { show: 'alice' }
      const expected: FeedSpellings = {
        uri: [
          'https://feed.podbean.com/alice/feed.xml',
          'https://s3.amazonaws.com/feed.podbean.com/alice/feed.xml',
        ],
        hint: { key: 'podbean:podcast' },
      }

      expect(podbean.feeds.getFeedSpellings('podcast', { values: value })).toEqual(expected)
    })

    it('should include the old feed path of the show subdomain', () => {
      const value = 'https://alice.podbean.com/e/some-episode'
      const params = { show: 'alice' }
      const expected: FeedSpellings = {
        uri: [
          'https://feed.podbean.com/alice/feed.xml',
          'https://s3.amazonaws.com/feed.podbean.com/alice/feed.xml',
          'https://alice.podbean.com/feed.xml',
        ],
        hint: { key: 'podbean:podcast' },
      }
      const pageFeeds = podbean.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('podcast', { values: params })).toEqual(expected)
    })

    it('should return the old feed path of the show subdomain without a show', () => {
      const value = 'https://alice.podbean.com/e/some-episode'
      const params = {}
      const expected: FeedEntry = {
        uri: 'https://alice.podbean.com/feed.xml',
        hint: { key: 'podbean:podcast' },
      }
      const pageFeeds = podbean.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('podcast', { values: params })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(podbean, [value, expected], false)
    })

    it('should keep a podcast feed already on its main URL', () => {
      const value = 'https://feed.podbean.com/carolcast/feed.xml'

      expect(getMainFeedUrl(value, [podbean])).toBe(value)
    })

    it('should keep a latest episode feed already on its main URL', () => {
      const value = 'https://feed.podbean.com/alice/last1/feed.xml'

      expect(getMainFeedUrl(value, [podbean])).toBe(value)
    })

    it('should return undefined for a feed path in another S3 bucket', () => {
      const value = 'https://s3.amazonaws.com/other-bucket/erinnotes/feed.xml'

      expect(getMainFeedUrl(value, [podbean])).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'http://example.com/carolcast/feed.xml'

      expect(getMainFeedUrl(value, [podbean])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(podbean.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(podbean.pages.readUrl(value)).toBeUndefined()
    })
  })

  describe('embeds', () => {
    it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(podbean.embeds, [value, key, params], false)
    })

    it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
      expect(podbean.embeds.readUrl(value)).toBeUndefined()
    })

    it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(podbean.embeds, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
        expectRead(podbean.embeds, [value, key, params], true)
      })

      it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainUrl(podbean.embeds, [value, expected], true)
      })
    })
  })
})
