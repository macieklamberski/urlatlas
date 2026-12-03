import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
import { newswire } from './newswire.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://acme.newswire.com/browse/rss/beat/industries-travel', { key: 'newswire:beat' }],
  ['https://acme.newswire.com/browse/rss/news', { key: 'newswire:news' }],
  ['https://acme.newswire.com/browse/rss/pr', { key: 'newswire:press-releases' }],
  ['https://acme.newswire.com/browse/rss/social', { key: 'newswire:social' }],
  ['https://acme.newswire.com/browse/rss/image', { key: 'newswire:images' }],
  ['https://acme.newswire.com/browse/rss/video', { key: 'newswire:videos' }],
  ['https://acme.newswire.com/browse/rss/audio', { key: 'newswire:audio' }],
  ['https://acme.newswire.com/browse/rss/event', { key: 'newswire:events' }],
  ['https://acme.newswire.com/browse/rss/social/twitter', { key: 'newswire:social-network' }],
  ['https://acme.newswire.com/browse/rss/social/vimeo', { key: 'newswire:social-network' }],
  ['https://acme.newswire.com/browse/rss', { key: 'newswire:newsroom' }],
  ['http://acme.newswire.com/browse/rss', { key: 'newswire:newsroom' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['http://acme.newswire.com/browse/rss/video/', { key: 'newswire:videos' }],
]

const pageCases: Array<PageCase> = [
  [
    'https://acme.newswire.com/',
    'newsroom',
    { newsroom: 'acme', domain: 'newswire.com', scheme: 'https' },
  ],
  [
    'https://acme.newswire.com/news/acme-opens-a-new-office-12345678',
    'newsroom',
    {
      newsroom: 'acme',
      domain: 'newswire.com',
      scheme: 'https',
    },
  ],
  [
    'https://acme.newswire.com/browse/beat/business-marketing',
    'beat',
    { newsroom: 'acme', domain: 'newswire.com', beat: 'business-marketing', scheme: 'https' },
  ],
  [
    'https://acme.newswire.com/browse/beat/business-marketing/extra',
    'newsroom',
    {
      newsroom: 'acme',
      domain: 'newswire.com',
      scheme: 'https',
    },
  ],
  [
    'https://acme.newswire.com/browse/pr',
    'pr',
    { newsroom: 'acme', domain: 'newswire.com', scheme: 'https' },
  ],
  [
    'https://acme.newswire.com/browse/news',
    'news',
    { newsroom: 'acme', domain: 'newswire.com', scheme: 'https' },
  ],
  [
    'https://acme.newswire.com/browse/social/twitter',
    'newsroom',
    { newsroom: 'acme', domain: 'newswire.com', scheme: 'https' },
  ],
  [
    'https://acme.newswire.com/browse/podcasts',
    'newsroom',
    { newsroom: 'acme', domain: 'newswire.com', scheme: 'https' },
  ],
  [
    'https://acme.newswire.com/browse/tag/marketing',
    'newsroom',
    { newsroom: 'acme', domain: 'newswire.com', scheme: 'https' },
  ],
  [
    'https://mediaroom.newswire.com/',
    'newsroom',
    { newsroom: 'mediaroom', domain: 'newswire.com', scheme: 'https' },
  ],
  [
    'https://acme.newswire.com/browse/image',
    'image',
    { newsroom: 'acme', domain: 'newswire.com', scheme: 'https' },
  ],
  [
    'https://acme.newswire.com/browse/video',
    'video',
    { newsroom: 'acme', domain: 'newswire.com', scheme: 'https' },
  ],
  [
    'https://acme.newswire.com/browse/audio',
    'audio',
    { newsroom: 'acme', domain: 'newswire.com', scheme: 'https' },
  ],
  [
    'https://acme.newswire.com/browse/event',
    'event',
    { newsroom: 'acme', domain: 'newswire.com', scheme: 'https' },
  ],
  [
    'https://acme.newswire.com/browse/social',
    'social',
    { newsroom: 'acme', domain: 'newswire.com', scheme: 'https' },
  ],
  [
    'http://acme.newswire.com/browse/pr',
    'pr',
    { newsroom: 'acme', domain: 'newswire.com', scheme: 'http' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://acme.newswire.com/browse/social/',
    'social',
    { newsroom: 'acme', domain: 'newswire.com', scheme: 'https' },
  ],
  [
    'https://acme.newswire.com/browse/PR',
    'pr',
    { newsroom: 'acme', domain: 'newswire.com', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.acme.newswire.com/',
  'https://www.newswire.com/',
  'https://newswire.com/',
  'https://example.com/',
  'not-a-url',
]

describe('newswire', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = newswire.feeds.readUrl(value)

      expect(newswire.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for the front page of a newsroom', () => {
      const value = 'https://acme.newswire.com/'

      expect(newswire.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a beat page', () => {
      const value = 'https://acme.newswire.com/browse/beat/industries-travel'

      expect(newswire.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a content type page', () => {
      const value = 'https://acme.newswire.com/browse/news'

      expect(newswire.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path with no beat', () => {
      const value = 'https://acme.newswire.com/browse/rss/beat'

      expect(newswire.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path of a content type no row lists', () => {
      const value = 'https://acme.newswire.com/browse/rss/podcast'

      expect(newswire.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below the news feed', () => {
      const value = 'https://acme.newswire.com/browse/rss/news/extra'

      expect(newswire.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://newswire.com/browse/rss'

      expect(newswire.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value = 'https://www.newswire.com/browse/rss'

      expect(newswire.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://news.acme.newswire.com/browse/rss'

      expect(newswire.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/browse/rss'

      expect(newswire.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(newswire.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a beat', () => {
      const value = { beat: 'industries-travel' }
      const expected = 'https://acme.newswire.com/browse/rss/beat/industries-travel'
      const pageFeeds = newswire.feeds.forSite('https://acme.newswire.com/')

      expect(pageFeeds?.getFeedUrl('beat', { values: value })).toBe(expected)
    })

    it('should build the newsroom feed', () => {
      const value = 'https://acme.newswire.com/browse/beat/industries-travel'
      const expected = 'https://acme.newswire.com/browse/rss'
      const pageFeeds = newswire.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('newsroom')).toBe(expected)
    })

    it('should keep the scheme of an http newsroom', () => {
      const value = 'http://acme.newswire.com/'
      const expected = 'http://acme.newswire.com/browse/rss'
      const pageFeeds = newswire.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('newsroom')).toBe(expected)
    })

    it('should build the news feed', () => {
      const value = 'https://acme.newswire.com/'
      const expected = 'https://acme.newswire.com/browse/rss/news'
      const pageFeeds = newswire.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('news')).toBe(expected)
    })

    it('should build the press releases feed', () => {
      const value = 'https://acme.newswire.com/'
      const expected = 'https://acme.newswire.com/browse/rss/pr'
      const pageFeeds = newswire.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('press-releases')).toBe(expected)
    })

    it('should build the social feed', () => {
      const value = 'https://acme.newswire.com/'
      const expected = 'https://acme.newswire.com/browse/rss/social'
      const pageFeeds = newswire.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('social')).toBe(expected)
    })

    it('should build the images feed', () => {
      const value = 'https://acme.newswire.com/'
      const expected = 'https://acme.newswire.com/browse/rss/image'
      const pageFeeds = newswire.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('images')).toBe(expected)
    })

    it('should build the videos feed', () => {
      const value = 'https://acme.newswire.com/'
      const expected = 'https://acme.newswire.com/browse/rss/video'
      const pageFeeds = newswire.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('videos')).toBe(expected)
    })

    it('should build the audio feed', () => {
      const value = 'https://acme.newswire.com/'
      const expected = 'https://acme.newswire.com/browse/rss/audio'
      const pageFeeds = newswire.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('audio')).toBe(expected)
    })

    it('should build the events feed', () => {
      const value = 'https://acme.newswire.com/'
      const expected = 'https://acme.newswire.com/browse/rss/event'
      const pageFeeds = newswire.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('events')).toBe(expected)
    })

    it('should build the feed of a social network', () => {
      const value = { network: 'twitter' }
      const expected = 'https://acme.newswire.com/browse/rss/social/twitter'
      const pageFeeds = newswire.feeds.forSite('https://acme.newswire.com/')

      expect(pageFeeds?.getFeedUrl('social-network', { values: value })).toBe(expected)
    })

    it('should return undefined for the newsroom feed without the page of a newsroom', () => {
      const value = 'newsroom'

      expect(newswire.feeds.getFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for the beat feed without a beat', () => {
      const value = {}
      const pageFeeds = newswire.feeds.forSite('https://acme.newswire.com/')

      expect(pageFeeds?.getFeedUrl('beat', { values: value })).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should keep a newsroom feed over https', () => {
      const value = 'https://acme.newswire.com/browse/rss'

      expect(getMainFeedUrl(value, [newswire])).toBe(value)
    })

    it('should keep a newsroom feed over http', () => {
      const value = 'http://acme.newswire.com/browse/rss'

      expect(getMainFeedUrl(value, [newswire])).toBe(value)
    })

    it('should keep a beat feed', () => {
      const value = 'https://acme.newswire.com/browse/rss/beat/industries-travel'

      expect(getMainFeedUrl(value, [newswire])).toBe(value)
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://newswire.com/browse/rss'

      expect(getMainFeedUrl(value, [newswire])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://acme.newswire.com/Browse/Beat/business-marketing'
      const expected = 'beat'
      const page = newswire.pages.readUrl(value)

      expect(page?.key).toBe(expected)
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = newswire.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(newswire.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = newswire.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
