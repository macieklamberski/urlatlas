import { describe, expect, it } from 'bun:test'
import type { FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedMainUrlCase } from './cases.js'
import { podlove } from './podlove.js'

const privateKeyCases: Array<FeedMainUrlCase> = [
  [
    'https://example.com/feed/mp3/?wpmfeedkey=1;0123456789abcdef0123456789abcdef',
    'https://example.com/feed/mp3/',
  ],
  ['https://example.com/feed/mp3/?feedkey=0123456789abcdef', 'https://example.com/feed/mp3/'],
  ['https://example.com/feed/mp3/?+feedkey=0123456789abcdef', 'https://example.com/feed/mp3/'],
  [
    'https://example.com/feed/mp3/?paged=2&wpmfeedkey=1;0123456789abcdef&key=B',
    'https://example.com/feed/mp3/?paged=2&key=B',
  ],
]

describe('podlove', () => {
  describe('getFeedHint', () => {
    it('should return undefined for a feed, which names no platform', () => {
      const value = 'https://freakshow.fm/feed/mp3'

      expect(podlove.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('readUrl', () => {
    it('should read a feed of a site at the top of its domain on any host', () => {
      const value = 'https://freakshow.fm/feed/mp3/'
      const feed = podlove.feeds.readUrl(value, { isAnyHost: true })

      expect(feed?.key).toBe('podcast')
      expect(feed?.values).toEqual({ scheme: 'https', host: 'freakshow.fm', slug: 'mp3' })
    })

    it('should read a feed of a site in a folder', () => {
      const value = 'https://example.com/podcast/feed/m4a/'
      const feed = podlove.feeds.readUrl(value, { isAnyHost: true })

      expect(feed?.key).toBe('podcast')
      expect(feed?.values).toEqual({
        scheme: 'https',
        host: 'example.com',
        base: ['podcast'],
        slug: 'm4a',
      })
    })

    it('should read the query spelling of a feed', () => {
      const value = 'https://einschlafen-podcast.de/?feed=mp3'
      const feed = podlove.feeds.readUrl(value, { isAnyHost: true })

      expect(feed?.key).toBe('podcast')
      expect(feed?.values).toEqual({ scheme: 'https', host: 'einschlafen-podcast.de', slug: 'mp3' })
    })

    it('should return undefined for an episode page', () => {
      const value = 'https://example.com/2024/05/an-episode/'

      expect(podlove.feeds.readUrl(value, { isAnyHost: true })).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build a feed under the slug given', () => {
      const value = {
        scheme: 'https',
        host: 'einschlafen-podcast.de',
        slug: 'mp3',
      }
      const expected = 'https://einschlafen-podcast.de/feed/mp3/'

      expect(podlove.feeds.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should build a feed of a site in a folder', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['podcast'],
        slug: 'opus',
      }
      const expected = 'https://example.com/podcast/feed/opus/'

      expect(podlove.feeds.getFeedUrl('podcast', { values: value })).toBe(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return a feed under its path and its query', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        slug: 'mp3',
      }
      const expected: FeedSpellings = {
        uri: ['https://example.com/feed/mp3/', 'https://example.com/?feed=mp3'],
        hint: { key: 'podlove:podcast' },
      }

      expect(podlove.feeds.getFeedSpellings('podcast', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a feed on any host', () => {
      const value = 'https://example.com/?feed=mp3'

      expect(getMainFeedUrl(value, [podlove])).toBeUndefined()
    })

    it.each(privateKeyCases)('should drop the private key of %s', (value, expected) => {
      expect(podlove.feeds.getMainFeedUrl(value, { isAnyHost: true })).toBe(expected)
    })
  })
})
