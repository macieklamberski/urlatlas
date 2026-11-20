import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { haleyJobs } from './haleyJobs.js'

describe('haleyJobs', () => {
  describe('getFeedHint', () => {
    it('should return undefined for a jobs feed, which names no platform', () => {
      const value = 'https://jobs.example.com/rss/rss.smpl?ff=1'

      expect(haleyJobs.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a job page', () => {
      const value = 'https://jobs.example.com/jb/Parts-Detailer-Jobs-in-Brownwood-Texas/14343371'

      expect(haleyJobs.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the full-description jobs feed of a board from a job page', () => {
      const value = 'https://jobs.example.com/jb/Parts-Detailer-Jobs-in-Brownwood-Texas/14343371'
      const expected = 'https://jobs.example.com/rss/rss.smpl?ff=1'
      const pageFeeds = haleyJobs.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('jobs')).toBe(expected)
    })

    it('should drop the query of a search page', () => {
      const value = 'https://jobs.example.com/index.smpl?arg=jb_search'
      const expected = 'https://jobs.example.com/rss/rss.smpl?ff=1'
      const pageFeeds = haleyJobs.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('jobs')).toBe(expected)
    })

    it('should keep the scheme of an http board', () => {
      const value = 'http://jobs.example.org/'
      const expected = 'http://jobs.example.org/rss/rss.smpl?ff=1'
      const pageFeeds = haleyJobs.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('jobs')).toBe(expected)
    })

    it('should build the jobs feed under a root given', () => {
      const value = { root: 'https://jobs.example.com' }
      const expected = 'https://jobs.example.com/rss/rss.smpl?ff=1'

      expect(haleyJobs.feeds.getFeedUrl('jobs', value)).toBe(expected)
    })

    it('should return undefined without the page of a board', () => {
      const value = 'jobs'

      expect(haleyJobs.feeds.getFeedUrl(value)).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the jobs feed of a board with its hint', () => {
      const value = 'https://jobs.example.com/'
      const expected: FeedEntry = {
        uri: 'https://jobs.example.com/rss/rss.smpl?ff=1',
        hint: { key: 'haley-jobs:jobs' },
      }
      const pageFeeds = haleyJobs.feeds.forUrl(value)

      expect(pageFeeds?.getFeedEntry('jobs')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a jobs feed over http', () => {
      const value = 'http://jobs.example.com/rss/rss.smpl?ff=1'

      expect(getMainFeedUrl(value, [haleyJobs])).toBeUndefined()
    })

    it('should return undefined for a jobs feed without ff=1', () => {
      const value = 'https://jobs.example.com/rss/rss.smpl'

      expect(getMainFeedUrl(value, [haleyJobs])).toBeUndefined()
    })
  })
})
