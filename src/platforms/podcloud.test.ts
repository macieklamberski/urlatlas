import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectRead } from './cases.js'
import { podcloud } from './podcloud.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice-podcast.lepodcast.fr/rss', { key: 'podcloud:podcast' }],
  ['http://alice-podcast.lepodcast.fr/rss', { key: 'podcloud:podcast' }],
  ['https://alice-podcast.lepodcast.fr/feed', { key: 'podcloud:podcast' }],
  ['http://alice-podcast.lepodcast.fr/feed', { key: 'podcloud:podcast' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://alice-podcast.lepodcast.fr/rss/', { key: 'podcloud:podcast' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://alice-podcast.lepodcast.fr/feed', 'https://alice-podcast.lepodcast.fr/rss'],
  ['http://alice-podcast.lepodcast.fr/feed', 'http://alice-podcast.lepodcast.fr/rss'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://alice-podcast.lepodcast.fr/rss/', 'https://alice-podcast.lepodcast.fr/rss'],
  ['https://alice-podcast.lepodcast.fr/feed/', 'https://alice-podcast.lepodcast.fr/rss'],
]

const pageCases: Array<PageCase> = [
  ['https://alice.lepodcast.fr/', 'show', { host: 'alice.lepodcast.fr', scheme: 'https' }],
  [
    'https://alice.lepodcast.fr/2024/01/post',
    'show',
    { host: 'alice.lepodcast.fr', scheme: 'https' },
  ],
  ['http://alice.lepodcast.fr/', 'show', { host: 'alice.lepodcast.fr', scheme: 'http' }],
  ['https://podcloud.fr/podcast/alice', 'show', { show: 'alice', scheme: 'https' }],
  ['https://podcloud.fr/podcast/alice/episodes', 'show', { show: 'alice', scheme: 'https' }],
]

const refusedPageValues: Array<string> = [
  'https://www.alice.lepodcast.fr/',
  'https://lepodcast.fr/',
  'https://www.lepodcast.fr/',
  'https://a.b.lepodcast.fr/',
  'https://example.com/',
  'https://podcloud.fr/',
  'https://podcloud.fr/podcast',
  'https://alice.podcloud.fr/podcast/alice',
]

const siteHosts: Array<string> = ['podcloud.fr', 'www.podcloud.fr']

describe('podcloud', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(podcloud, [value, expected], false)
    })

    it('should return undefined for an episode page', () => {
      const value = 'https://alice-podcast.lepodcast.fr/first-episode'

      expect(podcloud.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the home page of a show', () => {
      const value = 'https://alice-podcast.lepodcast.fr/'

      expect(podcloud.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the site feed on the apex domain', () => {
      const value = 'https://lepodcast.fr/rss.xml'

      expect(podcloud.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on the apex domain', () => {
      const value = 'https://lepodcast.fr/rss'

      expect(podcloud.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on the www host', () => {
      const value = 'https://www.lepodcast.fr/rss'

      expect(podcloud.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a nested subdomain', () => {
      const value = 'https://feeds.alice-podcast.lepodcast.fr/rss'

      expect(podcloud.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/rss'

      expect(podcloud.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(podcloud, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the podcast feed of a show page on podcloud.fr', () => {
      const value = 'https://podcloud.fr/podcast/alice'
      const values = podcloud.pages.readUrl(value)?.values
      const expected = 'https://alice.lepodcast.fr/rss'

      expect(podcloud.feeds.getFeedUrl('podcast', { values })).toBe(expected)
    })

    it('should build the podcast feed of a show', () => {
      const value = 'https://alice-podcast.lepodcast.fr/first-episode'
      const expected = 'https://alice-podcast.lepodcast.fr/rss'
      const pageFeeds = podcloud.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('podcast')).toBe(expected)
    })

    it('should return undefined on the site of podcloud.fr without a show', () => {
      const value = 'https://podcloud.fr/podcast/alice'
      const pageFeeds = podcloud.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('podcast')).toBeUndefined()
    })

    it('should return undefined on the www host of podcloud.fr', () => {
      const value = 'https://www.podcloud.fr/podcast/alice'
      const pageFeeds = podcloud.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('podcast')).toBeUndefined()
    })

    it('should keep the scheme of an http show', () => {
      const value = 'http://alice-podcast.lepodcast.fr/'
      const expected = 'http://alice-podcast.lepodcast.fr/rss'
      const pageFeeds = podcloud.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('podcast')).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the podcast feed of a show with its hint', () => {
      const value = 'https://alice-podcast.lepodcast.fr/'
      const expected: FeedEntry = {
        uri: 'https://alice-podcast.lepodcast.fr/rss',
        hint: { key: 'podcloud:podcast' },
      }
      const pageFeeds = podcloud.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('podcast')).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the podcast feed under /rss and under /feed', () => {
      const value = 'https://alice-podcast.lepodcast.fr/'
      const expected: FeedSpellings = {
        uri: ['https://alice-podcast.lepodcast.fr/rss', 'https://alice-podcast.lepodcast.fr/feed'],
        hint: { key: 'podcloud:podcast' },
      }
      const pageFeeds = podcloud.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('podcast')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(podcloud, [value, expected], false)
    })

    it('should keep a podcast feed over http', () => {
      const value = 'http://alice-podcast.lepodcast.fr/rss'

      expect(getMainFeedUrl(value, [podcloud])).toBe(value)
    })

    it('should return undefined for the /feed path on another host', () => {
      const value = 'https://example.com/feed'

      expect(getMainFeedUrl(value, [podcloud])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(podcloud, [value, expected], true)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(podcloud.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(podcloud.pages.readUrl(value)).toBeUndefined()
    })

    it.each(siteHosts)('should not read %s as the host of a show on any host', (host) => {
      const value = `https://${host}/about`

      expect(podcloud.pages.readUrl(value, { isAnyHost: true })).toBeUndefined()
    })
  })
})
