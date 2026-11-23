import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase } from './cases.js'
import { jellypod } from './jellypod.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice-podcast.jellypod.com/rss', { key: 'jellypod:podcast' }],
  ['https://alice-podcast.jellypod.com/rss/', { key: 'jellypod:podcast' }],
  ['http://alice-podcast.jellypod.com/rss', { key: 'jellypod:podcast' }],
  ['http://alice-podcast.jellypod.com/rss/', { key: 'jellypod:podcast' }],
]

describe('jellypod', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expect(jellypod.feeds.getFeedHint(value)).toEqual(expected)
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

    it('should return undefined for a feed path under www on a show subdomain', () => {
      const value = 'https://www.alice-podcast.jellypod.com/rss'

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
  })

  describe('getFeedUrl', () => {
    it('should build the podcast feed of a show from an episode page', () => {
      const value =
        'https://alice-podcast.jellypod.com/episodes/0b6f2c1e-4d3a-4f5b-9c8d-7e6f5a4b3c2d'
      const expected = 'https://alice-podcast.jellypod.com/rss'
      const pageFeeds = jellypod.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('podcast')).toBe(expected)
    })

    it('should keep the scheme of an http show page', () => {
      const value = 'http://alice-podcast.jellypod.com/'
      const expected = 'http://alice-podcast.jellypod.com/rss'
      const pageFeeds = jellypod.feeds.forUrl(value)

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
      const pageFeeds = jellypod.feeds.forUrl(value)

      expect(pageFeeds?.getFeedEntry('podcast')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a podcast feed over https', () => {
      const value = 'https://alice-podcast.jellypod.com/rss'

      expect(getMainFeedUrl(value, [jellypod])).toBeUndefined()
    })

    it('should return undefined for a podcast feed over http', () => {
      const value = 'http://alice-podcast.jellypod.com/rss'

      expect(getMainFeedUrl(value, [jellypod])).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex', () => {
      const value = 'http://jellypod.com/rss'

      expect(getMainFeedUrl(value, [jellypod])).toBeUndefined()
    })
  })
})
