import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry, FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { artstation } from './artstation.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.artstation.com/artwork.rss', { key: 'artstation:artwork' }],
  ['https://www.artstation.com/Artwork.rss', { key: 'artstation:portfolio' }],
  ['https://www.artstation.com/artwork.rss?sorting=latest', { key: 'artstation:artwork' }],
  ['https://www.artstation.com/artwork.rss?sorting=trending', { key: 'artstation:artwork' }],
  ['https://www.artstation.com/alice3dvfx.rss', { key: 'artstation:portfolio' }],
  ['http://www.artstation.com/bobpainter.rss', { key: 'artstation:portfolio' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://artstation.com/artwork.rss', { key: 'artstation:artwork' }],
  ['https://artstation.com/bobpainter.rss', { key: 'artstation:portfolio' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://www.artstation.com/artwork.rss', 'https://www.artstation.com/artwork.rss'],
  ['http://www.artstation.com/bobpainter.rss', 'https://www.artstation.com/bobpainter.rss'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://artstation.com/artwork.rss', 'https://www.artstation.com/artwork.rss'],
  [
    'https://artstation.com/artwork.rss?sorting=latest',
    'https://www.artstation.com/artwork.rss?sorting=latest',
  ],
  ['https://artstation.com/bobpainter.rss', 'https://www.artstation.com/bobpainter.rss'],
]

const feedMainUrls = [
  'https://www.artstation.com/artwork.rss',
  'https://www.artstation.com/artwork.rss?sorting=latest',
  'https://www.artstation.com/alice3dvfx.rss',
]

const feedLeftAloneUrls = [
  'http://www.artstation.com/alice3dvfx',
  'http://alice3dvfx.artstation.com/alice3dvfx.rss',
]

const pageCases: Array<PageCase> = [
  ['https://artist.artstation.com/', 'profile', { username: 'artist' }],
  ['https://alice.artstation.com/albums/all', 'profile', { username: 'alice' }],
  ['https://artstation.com/user', 'profile', { username: 'user' }],
  ['https://artstation.com', 'artwork', {}],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.artstation.com/artist', 'profile', { username: 'artist' }],
  ['https://www.artstation.com/alice/albums/all', 'profile', { username: 'alice' }],
  ['https://www.artstation.com/caf%C3%A9', 'profile', { username: 'café' }],
  ['https://www.artstation.com/', 'artwork', {}],
  ['https://www.artstation.com/artwork', 'artwork', {}],
  ['https://www.artstation.com/artwork/XnYlQm', 'project', { artworkId: 'XnYlQm' }],
  ['https://www.artstation.com/artwork/', 'artwork', {}],
]

const refusedPageValues: Array<string> = [
  'https://www.artstation.com/robots.txt',
  'https://a.b.artstation.com/',
  'https://www.alice.artstation.com/',
  'https://example.com/artist',
  'not-a-url',
]

describe('artstation', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = artstation.feeds.readUrl(value)

      expect(artstation.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a portfolio page', () => {
      const value = 'https://www.artstation.com/alice3dvfx'

      expect(artstation.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the artwork page', () => {
      const value = 'https://www.artstation.com/artwork'

      expect(artstation.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a portfolio subdomain', () => {
      const value = 'https://alice3dvfx.artstation.com/alice3dvfx.rss'

      expect(artstation.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed in a nested path', () => {
      const value = 'https://www.artstation.com/alice3dvfx/albums.rss'

      expect(artstation.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/alice3dvfx.rss'

      expect(artstation.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return the hint of a username with a hyphen', () => {
      const value = 'https://www.artstation.com/alice-3dvfx.rss'
      const expected: FeedHint = { key: 'artstation:portfolio' }

      expect(artstation.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a dot in the username', () => {
      const value = 'https://www.artstation.com/robots.txt.rss'

      expect(artstation.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(artstation.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the artwork feed', () => {
      const expected = 'https://www.artstation.com/artwork.rss'

      expect(artstation.feeds.getFeedUrl('artwork')).toBe(expected)
    })

    it('should build the artwork feed under a sorting', () => {
      const value = { sorting: 'latest' }
      const expected = 'https://www.artstation.com/artwork.rss?sorting=latest'

      expect(artstation.feeds.getFeedUrl('artwork', { values: value })).toBe(expected)
    })

    it('should encode a space in a sorting', () => {
      const value = { sorting: 'most viewed' }
      const expected = 'https://www.artstation.com/artwork.rss?sorting=most%20viewed'

      expect(artstation.feeds.getFeedUrl('artwork', { values: value })).toBe(expected)
    })

    it('should build the portfolio feed of a user', () => {
      const value = { username: 'alice3dvfx' }
      const expected = 'https://www.artstation.com/alice3dvfx.rss'

      expect(artstation.feeds.getFeedUrl('portfolio', { values: value })).toBe(expected)
    })

    it('should return undefined for the portfolio feed without a username', () => {
      const value = {}

      expect(artstation.feeds.getFeedUrl('portfolio', { values: value })).toBeUndefined()
    })

    it('should return undefined for a dot in the username', () => {
      const value = { username: 'robots.txt' }

      expect(artstation.feeds.getFeedUrl('portfolio', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the portfolio feed of a user with its hint', () => {
      const value = { username: 'alice3dvfx' }
      const expected: FeedEntry = {
        uri: 'https://www.artstation.com/alice3dvfx.rss',
        hint: { key: 'artstation:portfolio' },
      }

      expect(artstation.feeds.getFeedEntry('portfolio', { values: value })).toEqual(expected)
    })

    it('should return the sorted artwork feed with its hint', () => {
      const value = { sorting: 'latest' }
      const expected: FeedEntry = {
        uri: 'https://www.artstation.com/artwork.rss?sorting=latest',
        hint: { key: 'artstation:artwork' },
      }

      expect(artstation.feeds.getFeedEntry('artwork', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = artstation.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [artstation])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = artstation.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [artstation])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [artstation])).toBeUndefined()
    })

    it('should return undefined for a dot in the username', () => {
      const value = 'https://artstation.com/robots.txt.rss'

      expect(getMainFeedUrl(value, [artstation])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [artstation])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://www.artstation.com/Artwork'
      const expected = 'artwork'
      const page = artstation.pages.readUrl(value)

      expect(page?.key).toBe(expected)
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = artstation.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(artstation.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = artstation.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
