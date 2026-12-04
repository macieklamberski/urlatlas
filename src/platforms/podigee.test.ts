import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase, PlayerCase, PlayerMainUrlCase } from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectMainUrl, expectRead } from './cases.js'
import { podigee } from './podigee.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.podigee.io/feed/mp3', { key: 'podigee:podcast' }],
  ['http://alice.podigee.io/feed/mp3', { key: 'podigee:podcast' }],
  ['https://alice.podigee.io/feed/mp3?source=itunes', { key: 'podigee:podcast' }],
  ['https://alice.podigee.io/feed/mp3?auth=abc123', { key: 'podigee:podcast' }],
  ['https://alice.podigee.io/feed/aac', { key: 'podigee:podcast-encoding' }],
  ['https://alice.podigee.io/feed/opus', { key: 'podigee:podcast-encoding' }],
  ['https://alice.podigee.io/feed/vorbis', { key: 'podigee:podcast-encoding' }],
  ['https://alice.podigee.io/feeds/new_feed_12345/mp3', { key: 'podigee:feed' }],
  ['https://alice.podigee.io/feeds/new_feed_12345/aac', { key: 'podigee:feed-encoding' }],
  ['https://alice.podigee.io/feeds/new_feed_12345/opus', { key: 'podigee:feed-encoding' }],
  ['https://alice.podigee.io/feeds/new_feed_12345/vorbis', { key: 'podigee:feed-encoding' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.podigee.io/feed/mp3/', { key: 'podigee:podcast' }],
]

const feedMainUrls = [
  'https://alice.podigee.io/feed/mp3',
  'http://alice.podigee.io/feed/mp3',
  'https://alice.podigee.io/feed/aac',
  'https://alice.podigee.io/feeds/new_feed_12345/mp3',
  'https://alice.podigee.io/feeds/new_feed_12345/opus',
]

const feedUnchangedValues: Array<string> = ['http://example.com/feed/mp3']

const pageCases: Array<PageCase> = [
  ['https://alice.podigee.io/', 'podcast', { host: 'alice.podigee.io', scheme: 'https' }],
  [
    'https://alice.podigee.io/2024/01/post',
    'podcast',
    { host: 'alice.podigee.io', scheme: 'https' },
  ],
  ['http://alice.podigee.io/', 'podcast', { host: 'alice.podigee.io', scheme: 'http' }],
]

const refusedPageValues: Array<string> = [
  'https://www.alice.podigee.io/',
  'https://podigee.io/',
  'https://www.podigee.io/',
  'https://a.b.podigee.io/',
  'https://example.com/',
  'not-a-url',
]

const playerCases: Array<PlayerCase> = [
  [
    'https://cloudonaut.podigee.io/72-serverless-and-devops-a-match/embed?context=external',
    'episode',
    { scheme: 'https', host: 'cloudonaut.podigee.io', episode: '72-serverless-and-devops-a-match' },
  ],
  [
    'https://cloudonaut.podigee.io/an-unnumbered-episode/embed',
    'episode',
    { scheme: 'https', host: 'cloudonaut.podigee.io', episode: 'an-unnumbered-episode' },
  ],
  [
    'https://alleineistschwer.podigee.io/embed?context=external',
    'podcast',
    { scheme: 'https', host: 'alleineistschwer.podigee.io' },
  ],
  [
    'https://cloudonaut.podigee.io/embed',
    'podcast',
    { scheme: 'https', host: 'cloudonaut.podigee.io' },
  ],
  [
    'https://redfield.podigee.io/183-r-183/embed?context=external&token=j0d6cKXw8sAaSGMikUmG5A',
    'episode',
    {
      scheme: 'https',
      host: 'redfield.podigee.io',
      episode: '183-r-183',
      token: 'j0d6cKXw8sAaSGMikUmG5A',
    },
  ],
  [
    'https://redfield.podigee.io/embed?token=j0d6cKXw8sAaSGMikUmG5A',
    'podcast',
    { scheme: 'https', host: 'redfield.podigee.io', token: 'j0d6cKXw8sAaSGMikUmG5A' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://cloudonaut.podigee.io/72-serverless-and-devops-a-match/embed/',
    'episode',
    { scheme: 'https', host: 'cloudonaut.podigee.io', episode: '72-serverless-and-devops-a-match' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://www.podigee.io/42-an-episode/embed?context=external',
  'https://www.podigee.io/embed?context=external',
  'https://podigee.io/embed',
  'https://player.podigee-cdn.net/72-an-episode/embed',
  'https://cloudonaut.podigee.io/72-an-episode/embed/extra',
  'https://evil.test/42-an-episode/embed?context=external',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://cloudonaut.podigee.io/72-serverless-and-devops-a-match/embed',
    'https://cloudonaut.podigee.io/72-serverless-and-devops-a-match/embed?context=external',
  ],
  [
    'https://redfield.podigee.io/183-r-183/embed?context=external&token=j0d6cKXw8sAaSGMikUmG5A&utm_source=x',
    'https://redfield.podigee.io/183-r-183/embed?context=external&token=j0d6cKXw8sAaSGMikUmG5A',
  ],
  [
    'https://redfield.podigee.io/183-r-183/embed?token=j0d6cKXw8sAaSGMikUmG5A',
    'https://redfield.podigee.io/183-r-183/embed?context=external&token=j0d6cKXw8sAaSGMikUmG5A',
  ],
  ['https://cloudonaut.podigee.io/embed', 'https://cloudonaut.podigee.io/embed?context=external'],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://cloudonaut.podigee.io/72-serverless-and-devops-a-match/embed/',
    'https://cloudonaut.podigee.io/72-serverless-and-devops-a-match/embed?context=external',
  ],
]

describe('podigee', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(podigee, [value, expected], false)
    })

    it('should return undefined for a page of a show', () => {
      const value = 'https://alice.podigee.io/episodes'

      expect(podigee.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path without an encoding', () => {
      const value = 'https://alice.podigee.io/feed'

      expect(podigee.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an encoding no row lists', () => {
      const value = 'https://alice.podigee.io/feed/flac'

      expect(podigee.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a further feed without an encoding', () => {
      const value = 'https://alice.podigee.io/feeds/new_feed_12345'

      expect(podigee.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a further feed in an encoding no row lists', () => {
      const value = 'https://alice.podigee.io/feeds/new_feed_12345/flac'

      expect(podigee.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed of a network', () => {
      const value = 'https://alice.network.podigee.io/feed/mp3'

      expect(podigee.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://podigee.io/feed/mp3'

      expect(podigee.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value = 'https://www.podigee.io/feed/mp3'

      expect(podigee.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a show on its own domain', () => {
      const value = 'https://example.com/feed/mp3'

      expect(podigee.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(podigee, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the podcast feed of a show', () => {
      const value = 'https://alice.podigee.io/episodes'
      const expected = 'https://alice.podigee.io/feed/mp3'
      const pageFeeds = podigee.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('podcast')).toBe(expected)
    })

    it('should keep the scheme of a show opened over http', () => {
      const value = 'http://alice.podigee.io/'
      const expected = 'http://alice.podigee.io/feed/mp3'
      const pageFeeds = podigee.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('podcast')).toBe(expected)
    })

    it('should build the podcast feed of a show on its own domain', () => {
      const value = 'https://example.com/episodes'
      const expected = 'https://example.com/feed/mp3'
      const pageFeeds = podigee.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('podcast')).toBe(expected)
    })

    it('should build the aac feed for the podcast in another encoding', () => {
      const value = 'https://alice.podigee.io/episodes'
      const expected = 'https://alice.podigee.io/feed/aac'
      const pageFeeds = podigee.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('podcast-encoding')).toBe(expected)
    })

    it('should build a further feed of a show', () => {
      const value = 'https://alice.podigee.io/episodes'
      const params = { feed: 'new_feed_12345' }
      const expected = 'https://alice.podigee.io/feeds/new_feed_12345/mp3'
      const pageFeeds = podigee.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('feed', { values: params })).toBe(expected)
    })

    it('should encode a further feed name', () => {
      const value = 'https://alice.podigee.io/episodes'
      const params = { feed: 'new feed/1' }
      const expected = 'https://alice.podigee.io/feeds/new%20feed%2F1/mp3'
      const pageFeeds = podigee.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('feed', { values: params })).toBe(expected)
    })

    it('should return undefined for a further feed without its name', () => {
      const value = 'https://alice.podigee.io/episodes'
      const pageFeeds = podigee.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('feed')).toBeUndefined()
    })

    it('should build the aac feed for a further feed in another encoding', () => {
      const value = 'https://alice.podigee.io/episodes'
      const params = { feed: 'new_feed_12345' }
      const expected = 'https://alice.podigee.io/feeds/new_feed_12345/aac'
      const pageFeeds = podigee.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('feed-encoding', { values: params })).toBe(expected)
    })

    it('should return undefined without the page of a show', () => {
      const value = 'podcast'

      expect(podigee.feeds.getFeedUrl(value)).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the podcast feed of a show with its hint', () => {
      const value = 'https://alice.podigee.io/'
      const expected: FeedEntry = {
        uri: 'https://alice.podigee.io/feed/mp3',
        hint: { key: 'podigee:podcast' },
      }
      const pageFeeds = podigee.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('podcast')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(podigee, [value, value], false)
    })

    it.each(feedUnchangedValues)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [podigee])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(podigee.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(podigee.pages.readUrl(value)).toBeUndefined()
    })
  })

  describe('embeds', () => {
    it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(podigee.embeds, [value, key, params], false)
    })

    it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
      expect(podigee.embeds.readUrl(value)).toBeUndefined()
    })

    it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(podigee.embeds, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
        expectRead(podigee.embeds, [value, key, params], true)
      })

      it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainUrl(podigee.embeds, [value, expected], true)
      })
    })
  })
})
