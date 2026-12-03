import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedHint, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { castos } from './castos.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://feeds.castos.com/abc12', { key: 'castos:podcast' }],
  ['http://feeds.castos.com/abc12', { key: 'castos:podcast' }],
  ['https://feeds.castos.com/abc12?uuid=12345', { key: 'castos:podcast' }],
  ['https://alice-podcast.castos.com/feed', { key: 'castos:podcast' }],
  ['http://alice-podcast.castos.com/feed', { key: 'castos:podcast' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://feeds.castos.com/abc12/', { key: 'castos:podcast' }],
  ['https://alice-podcast.castos.com/feed/', { key: 'castos:podcast' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://feeds.castos.com/abc12', 'https://feeds.castos.com/abc12'],
  ['http://feeds.castos.com/abc12?uuid=12345', 'https://feeds.castos.com/abc12?uuid=12345'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://feeds.castos.com/abc12/', 'https://feeds.castos.com/abc12'],
  ['http://feeds.castos.com/abc12/', 'https://feeds.castos.com/abc12'],
]

const feedLeftAloneUrls = ['https://alice-podcast.castos.com/feed/']

const pageCases: Array<PageCase> = [
  ['https://myshow.castos.com/', 'show', { slug: 'myshow', domain: 'castos.com', scheme: 'https' }],
  [
    'https://alice-podcast.castos.com/episodes/first-episode',
    'show',
    {
      slug: 'alice-podcast',
      domain: 'castos.com',
      scheme: 'https',
    },
  ],
  [
    'http://alice-podcast.castos.com/',
    'show',
    { slug: 'alice-podcast', domain: 'castos.com', scheme: 'http' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://castos.com/',
  'https://www.castos.com',
  'https://blog.example.castos.com',
  'https://example.com/',
  'not-a-url',
]

describe('castos', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = castos.feeds.readUrl(value)

      expect(castos.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for the feed host root', () => {
      const value = 'https://feeds.castos.com/'

      expect(castos.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a feed id', () => {
      const value = 'https://feeds.castos.com/abc12/extra'

      expect(castos.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a show page', () => {
      const value = 'https://alice-podcast.castos.com/'

      expect(castos.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an episode page', () => {
      const value = 'https://alice-podcast.castos.com/episodes/first-episode'

      expect(castos.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the bare host', () => {
      const value = 'https://castos.com/feed'

      expect(castos.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a nested subdomain', () => {
      const value = 'https://blog.example.castos.com/feed'

      expect(castos.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/feed'

      expect(castos.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed id path on another host', () => {
      const value = 'https://example.com/abc12'

      expect(castos.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return the hint of a feed id in uppercase', () => {
      const value = 'https://feeds.castos.com/ABC12'
      const expected: FeedHint = { key: 'castos:podcast' }

      expect(castos.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a hyphen in the feed id', () => {
      const value = 'https://feeds.castos.com/abc-12'

      expect(castos.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(castos.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the podcast feed of a feed id', () => {
      const value = { feedId: 'abc12' }
      const expected = 'https://feeds.castos.com/abc12'

      expect(castos.feeds.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should build the podcast feed of a feed id from a show page', () => {
      const value = 'https://my-show.castos.com/'
      const params = { feedId: 'x8k2p' }
      const expected = 'https://feeds.castos.com/x8k2p'
      const pageFeeds = castos.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('podcast', { values: params })).toBe(expected)
    })

    it('should build the show site feed from a show page without a feed id', () => {
      const value = 'https://my-show.castos.com/'
      const expected = 'https://my-show.castos.com/feed'
      const pageFeeds = castos.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('podcast')).toBe(expected)
    })

    it('should keep the scheme of an http show page', () => {
      const value = 'http://my-show.castos.com/'
      const expected = 'http://my-show.castos.com/feed'
      const pageFeeds = castos.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('podcast')).toBe(expected)
    })

    it('should return undefined without a feed id or the page of a show', () => {
      const value = {}

      expect(castos.feeds.getFeedUrl('podcast', { values: value })).toBeUndefined()
    })

    it('should return undefined for a hyphen in the feed id', () => {
      const value = { feedId: 'abc-12' }

      expect(castos.feeds.getFeedUrl('podcast', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the podcast feed on feeds.castos.com and on the show site', () => {
      const value = 'https://my-show.castos.com/'
      const params = { feedId: 'x8k2p' }
      const expected: FeedSpellings = {
        uri: ['https://feeds.castos.com/x8k2p', 'https://my-show.castos.com/feed'],
        hint: { key: 'castos:podcast' },
      }
      const pageFeeds = castos.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('podcast', { values: params })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [castos])).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = castos.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [castos])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a feed already on its main URL', () => {
      const value = 'https://feeds.castos.com/abc12'

      expect(getMainFeedUrl(value, [castos])).toBe(value)
    })

    it('should return undefined for a show site feed, which names no feed id', () => {
      const value = 'https://alice-podcast.castos.com/feed'

      expect(getMainFeedUrl(value, [castos])).toBeUndefined()
    })

    it('should return undefined for a show site feed over http', () => {
      const value = 'http://alice-podcast.castos.com/feed'

      expect(getMainFeedUrl(value, [castos])).toBeUndefined()
    })

    it('should return undefined for a show page', () => {
      const value = 'http://alice-podcast.castos.com/'

      expect(getMainFeedUrl(value, [castos])).toBeUndefined()
    })

    it('should return undefined for a hyphen in the feed id', () => {
      const value = 'http://feeds.castos.com/abc-12'

      expect(getMainFeedUrl(value, [castos])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [castos])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = castos.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(castos.pages.readUrl(value)).toBeUndefined()
    })
  })
})
