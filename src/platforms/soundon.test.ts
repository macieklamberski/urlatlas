import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
import { soundon } from './soundon.js'

const feedClaimCases: Array<FeedClaimCase> = [
  [
    'https://feeds.soundon.fm/podcasts/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f.xml',
    { key: 'soundon:podcast' },
  ],
  [
    'https://feeds.soundon.fm/podcasts/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f.xml?r=1',
    { key: 'soundon:podcast' },
  ],
  [
    'http://feeds.soundon.fm/podcasts/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f.xml',
    { key: 'soundon:podcast' },
  ],
  [
    'https://feeds.soundon.fm/podcasts/0F4D2C1E-8A3B-4C5D-9E6F-7A8B9C0D1E2F.xml',
    { key: 'soundon:podcast' },
  ],
]

const pageCases: Array<PageCase> = [
  [
    'https://player.soundon.fm/p/2b3a8f6c-1234-4abc-9def-0123456789ab',
    'podcast',
    { podcastId: '2b3a8f6c-1234-4abc-9def-0123456789ab' },
  ],
  [
    'https://player.soundon.fm/p/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f',
    'podcast',
    { podcastId: '0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f' },
  ],
  [
    'https://player.soundon.fm/p/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f/episodes/1a2b3c4d-5e6f-4a7b-8c9d-0e1f2a3b4c5d',
    'podcast',
    {
      podcastId: '0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f',
    },
  ],
  [
    'https://player.soundon.fm/embed?podcast=0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f',
    'podcast',
    { podcastId: '0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f' },
  ],
  [
    'https://player.soundon.fm/p/0F4D2C1E-8A3B-4C5D-9E6F-7A8B9C0D1E2F',
    'podcast',
    { podcastId: '0F4D2C1E-8A3B-4C5D-9E6F-7A8B9C0D1E2F' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://player.soundon.fm/embed/?podcast=2b3a8f6c-1234-4abc-9def-0123456789ab',
    'podcast',
    { podcastId: '2b3a8f6c-1234-4abc-9def-0123456789ab' },
  ],
  [
    'https://player.soundon.fm/embed/?podcast=0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f&episode=1a2b3c4d-5e6f-4a7b-8c9d-0e1f2a3b4c5d',
    'podcast',
    { podcastId: '0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f' },
  ],
  [
    'https://player.soundon.fm/P/0F4D2C1E-8A3B-4C5D-9E6F-7A8B9C0D1E2F',
    'podcast',
    { podcastId: '0F4D2C1E-8A3B-4C5D-9E6F-7A8B9C0D1E2F' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://player.soundon.fm/p/xyz',
  'https://example.com/p/2b3a8f6c-1234-4abc-9def-0123456789ab',
  'https://player.soundon.fm/embed?episode=1a2b3c4d-5e6f-4a7b-8c9d-0e1f2a3b4c5d',
  'https://player.soundon.fm/p/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2fx',
  'https://player.soundon.fm/episode/1a2b3c4d-5e6f-4a7b-8c9d-0e1f2a3b4c5d',
  'https://player.soundon.fm/',
  'https://www.soundon.fm/p/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f',
  'https://example.com/p/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f',
  'https://example.com/',
  'not-a-url',
]

describe('soundon', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = soundon.feeds.readUrl(value)

      expect(soundon.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a podcast page', () => {
      const value = 'https://player.soundon.fm/p/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f'

      expect(soundon.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the player host', () => {
      const value = 'https://player.soundon.fm/podcasts/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f.xml'

      expect(soundon.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a podcast path without .xml', () => {
      const value = 'https://feeds.soundon.fm/podcasts/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f'

      expect(soundon.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path outside /podcasts', () => {
      const value = 'https://feeds.soundon.fm/episodes/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f.xml'

      expect(soundon.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/podcasts/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f.xml'

      expect(soundon.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a podcast', () => {
      const value = { podcastId: '0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f' }
      const expected = 'https://feeds.soundon.fm/podcasts/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f.xml'

      expect(soundon.feeds.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should keep the case of an uppercase podcast id', () => {
      const value = { podcastId: '0F4D2C1E-8A3B-4C5D-9E6F-7A8B9C0D1E2F' }
      const expected = 'https://feeds.soundon.fm/podcasts/0F4D2C1E-8A3B-4C5D-9E6F-7A8B9C0D1E2F.xml'

      expect(soundon.feeds.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should return undefined without a podcast id', () => {
      const value = {}

      expect(soundon.feeds.getFeedUrl('podcast', { values: value })).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should write a feed under http over https', () => {
      const value = 'http://feeds.soundon.fm/podcasts/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f.xml'
      const expected = 'https://feeds.soundon.fm/podcasts/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f.xml'

      expect(getMainFeedUrl(value, [soundon])).toBe(expected)
    })

    it('should keep a feed already on its main URL', () => {
      const value = 'https://feeds.soundon.fm/podcasts/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f.xml'

      expect(getMainFeedUrl(value, [soundon])).toBe(value)
    })

    it('should keep a feed with a query', () => {
      const value = 'https://feeds.soundon.fm/podcasts/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f.xml?r=1'

      expect(getMainFeedUrl(value, [soundon])).toBe(value)
    })

    it('should return undefined for a podcast page', () => {
      const value = 'http://player.soundon.fm/p/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f'

      expect(getMainFeedUrl(value, [soundon])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = soundon.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(soundon.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://player.soundon.fm/P/2b3a8f6c-1234-4abc-9def-0123456789ab'
      const page = soundon.pages.readUrl(value)

      expect(page?.key).toBe('podcast')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = soundon.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
