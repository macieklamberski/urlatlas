import { describe, expect, it } from 'bun:test'
import { getMainFeedUrl } from '../utils/feeds.js'
import { ausha } from './ausha.js'
import type { FeedClaimCase, PageCase, PlayerCase, PlayerMainUrlCase } from './cases.js'
import { expectFeedHint, expectMainUrl, expectRead } from './cases.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://feed.ausha.co/abc123', { key: 'ausha:podcast' }],
  ['http://feed.ausha.co/abc123', { key: 'ausha:podcast' }],
]

const feedLeftAloneUrls = ['https://feed.ausha.co/abc123/']

const pageCases: Array<PageCase> = [
  [
    'https://podcast.ausha.co/my-show',
    'show',
    { host: 'podcast.ausha.co', show: 'my-show', scheme: 'https' },
  ],
  [
    'https://smartlink.ausha.co/my-show',
    'show',
    { host: 'smartlink.ausha.co', show: 'my-show', scheme: 'https' },
  ],
  [
    'https://podcast.ausha.co/example-show',
    'show',
    { host: 'podcast.ausha.co', show: 'example-show', scheme: 'https' },
  ],
  [
    'https://podcast.ausha.co/example-show/example-episode',
    'show',
    { host: 'podcast.ausha.co', show: 'example-show', scheme: 'https' },
  ],
  [
    'https://smartlink.ausha.co/example-show',
    'show',
    { host: 'smartlink.ausha.co', show: 'example-show', scheme: 'https' },
  ],
  [
    'https://smartlink.ausha.co/example-show/example-episode',
    'show',
    {
      host: 'smartlink.ausha.co',
      show: 'example-show',
      scheme: 'https',
    },
  ],
]

const refusedPageValues: Array<string> = [
  'https://podcast.ausha.co/',
  'https://example.com/my-show',
  'https://www.ausha.co/example-show',
  'https://example.com/example-show',
  'https://example.com/',
  'not-a-url',
]

const playerCases: Array<PlayerCase> = [
  ['https://player.ausha.co/?podcastId=BGKwJUJG8D9m&v=3', 'episode', { podcastId: 'BGKwJUJG8D9m' }],
  [
    'https://player.ausha.co/?podcastId=dBDjWc7Y6Pny&v=3&t=30',
    'episode',
    { podcastId: 'dBDjWc7Y6Pny', t: '30' },
  ],
  [
    'https://player.ausha.co/index.html?podcastId=b3GxmHMGPEaQ&v=3',
    'episode',
    { host: 'player.ausha.co', podcastId: 'b3GxmHMGPEaQ', version: '3', scheme: 'https' },
  ],
  [
    'https://widget.ausha.co/index.html?podcastId=BGKwJUJG8D9m&v=2',
    'episode',
    { host: 'widget.ausha.co', podcastId: 'BGKwJUJG8D9m', version: '2', scheme: 'https' },
  ],
  [
    'https://widget.ausha.co/?podcastId=BGKwJUJG8D9m',
    'episode',
    { host: 'widget.ausha.co', podcastId: 'BGKwJUJG8D9m', scheme: 'https' },
  ],
  ['https://player.ausha.co/?showId=4qgQzfO219p2&v=3', 'show', { showId: '4qgQzfO219p2' }],
  [
    'https://widget.ausha.co/index.html?chanId=y8wm8Tlwvv5L&showId=b7z8KuEkzXPd&display=horizontal&v=2&height=200px&mode=latest',
    'show',
    { host: 'widget.ausha.co', showId: 'b7z8KuEkzXPd', version: '2', scheme: 'https' },
  ],
  [
    'https://player.ausha.co/?showId=4qgQzfO219p2&podcastId=YK049s1DdWXX&t=0&v=3&playerId=ausha-vZGt',
    'episode',
    { podcastId: 'YK049s1DdWXX', t: '0' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://player.ausha.co/?color=%23001B2D&v=3',
  'https://player.ausha.co/ausha-player.js?podcastId=BGKwJUJG8D9m',
  'https://podcast.ausha.co/comicsdiscovery?podcastId=BGKwJUJG8D9m',
  'https://www.ausha.co/?podcastId=BGKwJUJG8D9m',
  'https://player.ausha.co/?podcastId=BGKwJUJG8D9m&v=next',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://player.ausha.co/?podcastId=BGKwJUJG8D9m&color=%23001B2D&v=3',
    'https://player.ausha.co/?podcastId=BGKwJUJG8D9m&v=3',
  ],
  [
    'https://player.ausha.co/?podcastId=dBDjWc7Y6Pny&v=3&t=0',
    'https://player.ausha.co/?podcastId=dBDjWc7Y6Pny&v=3&t=0',
  ],
  [
    'https://player.ausha.co/index.html?podcastId=b3GxmHMGPEaQ&v=3',
    'https://player.ausha.co/?podcastId=b3GxmHMGPEaQ&v=3',
  ],
  [
    'https://widget.ausha.co/index.html?chanId=y8wm8Tlwvv5L&showId=b7z8KuEkzXPd&color=%23D0021B&display=horizontal&v=2&height=200px&autonext=1&podcastId=BGA94HJRGq7R',
    'https://player.ausha.co/?podcastId=BGA94HJRGq7R&v=3',
  ],
  [
    'https://player.ausha.co/?podcastId=yknWu4dagvGo&display=vertical&showId=yXGrf5edXR3o&v=3',
    'https://player.ausha.co/?podcastId=yknWu4dagvGo&v=3',
  ],
  [
    'https://player.ausha.co/?showId=4qgQzfO219p2&multishow=false&v=3',
    'https://player.ausha.co/?showId=4qgQzfO219p2&v=3',
  ],
]

describe('ausha', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(ausha, [value, expected], false)
    })

    it('should return undefined for the feed host root', () => {
      const value = 'https://feed.ausha.co/'

      expect(ausha.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a podcast feed', () => {
      const value = 'https://feed.ausha.co/abc123/episodes'

      expect(ausha.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a show page', () => {
      const value = 'https://podcast.ausha.co/example-show'

      expect(ausha.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed id under another host', () => {
      const value = 'https://feed.example.com/abc123'

      expect(ausha.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a podcast', () => {
      const value = { feedId: 'abc123' }
      const expected = 'https://feed.ausha.co/abc123'

      expect(ausha.feeds.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should return undefined for the podcast feed without a feed id', () => {
      const value = {}

      expect(ausha.feeds.getFeedUrl('podcast', { values: value })).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [ausha])).toBeUndefined()
    })

    it('should write a podcast feed over http as its main URL', () => {
      const value = 'http://feed.ausha.co/abc123'
      const expected = 'https://feed.ausha.co/abc123'

      expect(getMainFeedUrl(value, [ausha])).toBe(expected)
    })

    it('should keep a podcast feed already on its main URL', () => {
      const value = 'https://feed.ausha.co/abc123'

      expect(getMainFeedUrl(value, [ausha])).toBe(value)
    })

    it('should return undefined for a podcast feed with a trailing slash', () => {
      const value = 'https://feed.ausha.co/abc123/'

      expect(getMainFeedUrl(value, [ausha])).toBeUndefined()
    })

    it('should return undefined for a show page', () => {
      const value = 'https://podcast.ausha.co/example-show'

      expect(getMainFeedUrl(value, [ausha])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(ausha.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(ausha.pages.readUrl(value)).toBeUndefined()
    })
  })

  describe('embeds', () => {
    it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(ausha.embeds, [value, key, params], false)
    })

    it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
      expect(ausha.embeds.readUrl(value)).toBeUndefined()
    })

    it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(ausha.embeds, [value, expected], false)
    })
  })
})
