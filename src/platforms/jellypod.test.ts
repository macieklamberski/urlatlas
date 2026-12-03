import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { jellypod } from './jellypod.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice-podcast.jellypod.com/rss', { key: 'jellypod:podcast' }],
  ['http://alice-podcast.jellypod.com/rss', { key: 'jellypod:podcast' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://alice-podcast.jellypod.com/rss/', { key: 'jellypod:podcast' }],
  ['http://alice-podcast.jellypod.com/rss/', { key: 'jellypod:podcast' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = []

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://alice-podcast.jellypod.com/rss/', 'https://alice-podcast.jellypod.com/rss'],
  ['http://alice-podcast.jellypod.com/rss/', 'http://alice-podcast.jellypod.com/rss'],
]

const pageCases: Array<PageCase> = [
  [
    'https://alice-podcast.jellypod.com/',
    'show',
    { host: 'alice-podcast.jellypod.com', scheme: 'https' },
  ],
  [
    'https://alice-podcast.jellypod.com/episodes/0b6f2c1e-4d3a-4f5b-9c8d-7e6f5a4b3c2d',
    'show',
    {
      host: 'alice-podcast.jellypod.com',
      scheme: 'https',
    },
  ],
  [
    'http://alice-podcast.jellypod.com/',
    'show',
    { host: 'alice-podcast.jellypod.com', scheme: 'http' },
  ],
  [
    'https://alice-podcast.jellypod.com/rss',
    'show',
    { host: 'alice-podcast.jellypod.com', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.alice-podcast.jellypod.com/',
  'https://jellypod.com/',
  'https://www.jellypod.com/',
  'https://example.com/',
  'not-a-url',
]

describe('jellypod', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = jellypod.feeds.readUrl(value)

      expect(jellypod.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a show page', () => {
      const value = 'https://alice-podcast.jellypod.com/'

      expect(jellypod.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an episode page', () => {
      const value =
        'https://alice-podcast.jellypod.com/episodes/0b6f2c1e-4d3a-4f5b-9c8d-7e6f5a4b3c2d'

      expect(jellypod.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another path on a show host', () => {
      const value = 'https://alice-podcast.jellypod.com/feed'

      expect(jellypod.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a nested subdomain', () => {
      const value = 'https://blog.alice-podcast.jellypod.com/rss'

      expect(jellypod.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex', () => {
      const value = 'https://jellypod.com/rss'

      expect(jellypod.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the www host', () => {
      const value = 'https://www.jellypod.com/rss'

      expect(jellypod.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/rss'

      expect(jellypod.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(jellypod.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the podcast feed of a show from an episode page', () => {
      const value =
        'https://alice-podcast.jellypod.com/episodes/0b6f2c1e-4d3a-4f5b-9c8d-7e6f5a4b3c2d'
      const expected = 'https://alice-podcast.jellypod.com/rss'
      const pageFeeds = jellypod.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('podcast')).toBe(expected)
    })

    it('should keep the scheme of an http show page', () => {
      const value = 'http://alice-podcast.jellypod.com/'
      const expected = 'http://alice-podcast.jellypod.com/rss'
      const pageFeeds = jellypod.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('podcast')).toBe(expected)
    })

    it('should return undefined without the page of a show', () => {
      const value = 'podcast'

      expect(jellypod.feeds.getFeedUrl(value)).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the podcast feed of a show with its hint', () => {
      const value = 'https://alice-podcast.jellypod.com/'
      const expected: FeedEntry = {
        uri: 'https://alice-podcast.jellypod.com/rss',
        hint: { key: 'jellypod:podcast' },
      }
      const pageFeeds = jellypod.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('podcast')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = jellypod.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [jellypod])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a podcast feed over https', () => {
      const value = 'https://alice-podcast.jellypod.com/rss'

      expect(getMainFeedUrl(value, [jellypod])).toBe(value)
    })

    it('should keep a podcast feed over http', () => {
      const value = 'http://alice-podcast.jellypod.com/rss'

      expect(getMainFeedUrl(value, [jellypod])).toBe(value)
    })

    it('should return undefined for a feed path on the apex', () => {
      const value = 'http://jellypod.com/rss'

      expect(getMainFeedUrl(value, [jellypod])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [jellypod])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = jellypod.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(jellypod.pages.readUrl(value)).toBeUndefined()
    })
  })
})
