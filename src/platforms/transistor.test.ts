import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase, PlayerCase, PlayerMainUrlCase } from './cases.js'
import { expectFeedHint, expectMainUrl, expectRead } from './cases.js'
import { transistor } from './transistor.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://feeds.transistor.fm/bob-podcast', { key: 'transistor:podcast' }],
  ['https://feeds.transistor.fm/alice.show', { key: 'transistor:podcast' }],
  ['http://feeds.transistor.fm/bob-podcast', { key: 'transistor:podcast' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://feeds.transistor.fm/bob-podcast/', { key: 'transistor:podcast' }],
]

const pageCases: Array<PageCase> = [
  [
    'https://alice.transistor.fm/',
    'show',
    { slug: 'alice', domain: 'transistor.fm', scheme: 'https' },
  ],
  [
    'https://alice.transistor.fm/episodes/one',
    'show',
    { slug: 'alice', domain: 'transistor.fm', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://transistor.fm/',
  'https://www.transistor.fm/',
  'https://a.b.transistor.fm/',
  'https://example.com/',
  'not-a-url',
]

const playerCases: Array<PlayerCase> = [
  ['https://share.transistor.fm/e/c3be87f9', 'episode', { id: 'c3be87f9' }],
  ['https://share.transistor.fm/e/c3be87f9/dark', 'episode', { id: 'c3be87f9', option: 'dark' }],
  ['https://share.transistor.fm/s/c3be87f9', 'episode', { id: 'c3be87f9' }],
  ['https://share.transistor.fm/e/megamaker/latest', 'latest', { slug: 'megamaker' }],
  ['https://share.transistor.fm/e/megamaker/playlist', 'playlist', { slug: 'megamaker' }],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://share.transistor.fm/e/megamaker/Latest', 'latest', { slug: 'megamaker' }],
  ['https://share.transistor.fm/e/c3be87f9/', 'episode', { id: 'c3be87f9' }],
]

const refusedPlayerValues: Array<string> = [
  'https://share.transistor.fm/e/c3be87f9.mp3',
  'https://share.transistor.fm/s/668ca5be.mp3',
  'https://share.transistor.fm/s/668ca5be/8a7b6c5d.vtt',
  'https://share.transistor.fm/e',
  'https://share.transistor.fm/pricing',
  'https://evil.test/e/c3be87f9',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://share.transistor.fm/s/c3be87f9', 'https://share.transistor.fm/e/c3be87f9'],
  ['https://share.transistor.fm/e/c3be87f9/dark', 'https://share.transistor.fm/e/c3be87f9'],
  [
    'https://share.transistor.fm/e/9c9c187c#t=20m55s',
    'https://share.transistor.fm/e/9c9c187c#t=20m55s',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://share.transistor.fm/e/megamaker/Latest',
    'https://share.transistor.fm/e/megamaker/latest',
  ],
]

describe('transistor', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(transistor, [value, expected], false)
    })

    it('should return undefined for a show page', () => {
      const value = 'https://bob-podcast.transistor.fm/'

      expect(transistor.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed host root', () => {
      const value = 'https://feeds.transistor.fm/'

      expect(transistor.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a nested path on the feed host', () => {
      const value = 'https://feeds.transistor.fm/bob-podcast/episodes'

      expect(transistor.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex', () => {
      const value = 'https://transistor.fm/bob-podcast'

      expect(transistor.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/bob-podcast'

      expect(transistor.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(transistor, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the podcast feed of a slug', () => {
      const value = { slug: 'bob-podcast' }
      const expected = 'https://feeds.transistor.fm/bob-podcast'

      expect(transistor.feeds.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should keep a dot in a slug', () => {
      const value = { slug: 'alice.show' }
      const expected = 'https://feeds.transistor.fm/alice.show'

      expect(transistor.feeds.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should encode a space in a slug', () => {
      const value = { slug: 'bob podcast' }
      const expected = 'https://feeds.transistor.fm/bob%20podcast'

      expect(transistor.feeds.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should return undefined for the podcast feed without a slug', () => {
      const value = {}

      expect(transistor.feeds.getFeedUrl('podcast', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the podcast feed of a slug with its hint', () => {
      const value = { slug: 'bob-podcast' }
      const expected: FeedEntry = {
        uri: 'https://feeds.transistor.fm/bob-podcast',
        hint: { key: 'transistor:podcast' },
      }

      expect(transistor.feeds.getFeedEntry('podcast', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should write a podcast feed over http under https', () => {
      const value = 'http://feeds.transistor.fm/bob-podcast'
      const expected = 'https://feeds.transistor.fm/bob-podcast'

      expect(getMainFeedUrl(value, [transistor])).toBe(expected)
    })

    it('should keep a podcast feed already on its main URL', () => {
      const value = 'https://feeds.transistor.fm/bob-podcast'

      expect(getMainFeedUrl(value, [transistor])).toBe(value)
    })

    it('should return undefined for a show page', () => {
      const value = 'http://bob-podcast.transistor.fm/'

      expect(getMainFeedUrl(value, [transistor])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(transistor.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(transistor.pages.readUrl(value)).toBeUndefined()
    })
  })

  describe('embeds', () => {
    it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(transistor.embeds, [value, key, params], false)
    })

    it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
      expect(transistor.embeds.readUrl(value)).toBeUndefined()
    })

    it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(transistor.embeds, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
        expectRead(transistor.embeds, [value, key, params], true)
      })

      it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainUrl(transistor.embeds, [value, expected], true)
      })
    })
  })
})
