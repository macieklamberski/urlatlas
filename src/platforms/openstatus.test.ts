import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase } from './cases.js'
import { openstatus } from './openstatus.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.openstatus.dev/feed/rss', { key: 'openstatus:updates', format: 'rss' }],
  ['https://example.openstatus.dev/feed/atom', { key: 'openstatus:updates', format: 'atom' }],
  ['http://example.openstatus.dev/feed/atom', { key: 'openstatus:updates', format: 'atom' }],
  ['http://example.openstatus.dev/feed/rss/', { key: 'openstatus:updates', format: 'rss' }],
  ['https://example.stpg.dev/feed/rss', { key: 'openstatus:updates', format: 'rss' }],
  ['https://example.stpg.dev/feed/atom', { key: 'openstatus:updates', format: 'atom' }],
]

describe('openstatus', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expect(openstatus.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a page on a status page subdomain', () => {
      const value = 'https://example.openstatus.dev/events'

      expect(openstatus.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed in a format no row lists', () => {
      const value = 'https://example.openstatus.dev/feed/json'

      expect(openstatus.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://status.example.com/feed/rss'

      expect(openstatus.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on www', () => {
      const value = 'https://www.openstatus.dev/feed/rss'

      expect(openstatus.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host of the short domain', () => {
      const value = 'https://www.stpg.dev/feed/rss'

      expect(openstatus.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://openstatus.dev/feed/rss'

      expect(openstatus.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://status.example.openstatus.dev/feed/rss'

      expect(openstatus.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS feed of a status page on a custom domain', () => {
      const value = 'https://status.example.com/'
      const expected = 'https://status.example.com/feed/rss'
      const pageFeeds = openstatus.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('updates', {}, 'rss')).toBe(expected)
    })

    it('should build the Atom feed of a status page on a custom domain', () => {
      const value = 'https://status.example.com/'
      const expected = 'https://status.example.com/feed/atom'
      const pageFeeds = openstatus.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('updates', {}, 'atom')).toBe(expected)
    })

    it('should build the feed of a status page on the short domain', () => {
      const value = 'https://example.stpg.dev/events'
      const expected = 'https://example.stpg.dev/feed/rss'
      const pageFeeds = openstatus.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('updates', {}, 'rss')).toBe(expected)
    })

    it('should keep the scheme of an http status page', () => {
      const value = 'http://example.openstatus.dev/'
      const expected = 'http://example.openstatus.dev/feed/rss'
      const pageFeeds = openstatus.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('updates', {}, 'rss')).toBe(expected)
    })

    it('should return undefined without a page', () => {
      const value = {}

      expect(openstatus.feeds.getFeedUrl('updates', value, 'rss')).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a status page with the format in its hint', () => {
      const value = 'https://status.example.com/'
      const expected: FeedEntry = {
        uri: 'https://status.example.com/feed/atom',
        hint: { key: 'openstatus:updates', format: 'atom' },
      }
      const pageFeeds = openstatus.feeds.forUrl(value)

      expect(pageFeeds?.getFeedEntry('updates', {}, 'atom')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a feed on openstatus.dev over https', () => {
      const value = 'https://example.openstatus.dev/feed/rss'

      expect(getMainFeedUrl(value, [openstatus])).toBeUndefined()
    })

    it('should return undefined for a feed on the short domain', () => {
      const value = 'https://example.stpg.dev/feed/atom'

      expect(getMainFeedUrl(value, [openstatus])).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://status.example.com/feed/rss'

      expect(getMainFeedUrl(value, [openstatus])).toBeUndefined()
    })
  })
})
