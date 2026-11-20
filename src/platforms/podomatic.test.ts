import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { podomatic } from './podomatic.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://example-show.podomatic.com/rss2.xml', { key: 'podomatic:show' }],
  ['http://example-show.podomatic.com/rss2.xml', { key: 'podomatic:show' }],
  ['https://example-show.podomatic.com/archive/rss2.xml', { key: 'podomatic:show' }],
]

const leftAloneUrls = [
  'https://example-show.podomatic.com/rss2.xml',
  'http://example-show.podomatic.com/rss2.xml',
  'https://www.podomatic.com/rss2.xml',
  'https://example.com/rss2.xml',
]

describe('podomatic', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(podomatic.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a show page', () => {
      const value = 'https://example-show.podomatic.com/'

      expect(podomatic.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another feed file on a show subdomain', () => {
      const value = 'https://example-show.podomatic.com/rss.xml'

      expect(podomatic.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a directory page of a show', () => {
      const value = 'https://www.podomatic.com/podcasts/example-show'

      expect(podomatic.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the www host', () => {
      const value = 'https://www.podomatic.com/rss2.xml'

      expect(podomatic.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex domain', () => {
      const value = 'https://podomatic.com/rss2.xml'

      expect(podomatic.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a nested subdomain', () => {
      const value = 'https://blog.example-show.podomatic.com/rss2.xml'

      expect(podomatic.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/rss2.xml'

      expect(podomatic.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the show feed on the subdomain of a show page', () => {
      const value = 'https://example-show.podomatic.com/'
      const expected = 'https://example-show.podomatic.com/rss2.xml'
      const pageFeeds = podomatic.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('show')).toBe(expected)
    })

    it('should keep the scheme of an http show page', () => {
      const value = 'http://example-show.podomatic.com/'
      const expected = 'http://example-show.podomatic.com/rss2.xml'
      const pageFeeds = podomatic.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('show')).toBe(expected)
    })

    it('should build the show feed on a given host from a directory page', () => {
      const value = 'https://www.podomatic.com/podcasts/example-show'
      const params = { host: 'example-show.podomatic.com' }
      const expected = 'https://example-show.podomatic.com/rss2.xml'
      const pageFeeds = podomatic.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('show', params)).toBe(expected)
    })

    it('should return undefined for the show feed without a page', () => {
      expect(podomatic.feeds.getFeedUrl('show')).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the show feed and its archive spelling', () => {
      const value = 'https://example-show.podomatic.com/'
      const expected: FeedEntry = {
        uri: [
          'https://example-show.podomatic.com/rss2.xml',
          'https://example-show.podomatic.com/archive/rss2.xml',
        ],
        hint: { key: 'podomatic:show' },
      }
      const pageFeeds = podomatic.feeds.forUrl(value)

      expect(pageFeeds?.getFeedSpellings('show')).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should return undefined for a URL that does not parse', () => {
      const value = 'not-a-url'

      expect(podomatic.feeds.forUrl(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should write an archive feed as the show feed', () => {
      const value = 'https://example-show.podomatic.com/archive/rss2.xml'
      const expected = 'https://example-show.podomatic.com/rss2.xml'

      expect(getMainFeedUrl(value, [podomatic])).toBe(expected)
    })

    it.each(leftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [podomatic])).toBeUndefined()
    })
  })
})
