import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedSpellings } from '../../types.js'
import { podomatic } from './podomatic.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example-show.podomatic.com/rss2.xml', { key: 'podomatic:show' }],
  ['http://example-show.podomatic.com/rss2.xml', { key: 'podomatic:show' }],
  ['https://example-show.podomatic.com/archive/rss2.xml', { key: 'podomatic:show' }],
]

const feedMainUrls = ['http://example-show.podomatic.com/rss2.xml']

const feedLeftAloneUrls = ['https://www.podomatic.com/rss2.xml', 'https://example.com/rss2.xml']

describe('podomatic', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(podomatic, [value, expected], false)
    })

    it('should return undefined for a show page', () => {
      const value = 'https://example-show.podomatic.com/'

      expect(podomatic.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another feed file on a show subdomain', () => {
      const value = 'https://example-show.podomatic.com/rss.xml'

      expect(podomatic.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a directory page of a show', () => {
      const value = 'https://www.podomatic.com/podcasts/example-show'

      expect(podomatic.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the www host', () => {
      const value = 'https://www.podomatic.com/rss2.xml'

      expect(podomatic.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex domain', () => {
      const value = 'https://podomatic.com/rss2.xml'

      expect(podomatic.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a nested subdomain', () => {
      const value = 'https://blog.example-show.podomatic.com/rss2.xml'

      expect(podomatic.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/rss2.xml'

      expect(podomatic.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should write a capitalized show in lowercase on its subdomain', () => {
      const value = {
        scheme: 'https',
        show: 'Example-Show',
      }
      const expected = 'https://example-show.podomatic.com/rss2.xml'

      expect(podomatic.getFeedUrl('show', { values: value })).toBe(expected)
    })

    it('should build the show feed on the subdomain of a show page', () => {
      const value = 'https://example-show.podomatic.com/'
      const expected = 'https://example-show.podomatic.com/rss2.xml'
      const pageFeeds = podomatic.forSite(value)

      expect(pageFeeds?.getFeedUrl('show')).toBe(expected)
    })

    it('should keep the scheme of an http show page', () => {
      const value = 'http://example-show.podomatic.com/'
      const expected = 'http://example-show.podomatic.com/rss2.xml'
      const pageFeeds = podomatic.forSite(value)

      expect(pageFeeds?.getFeedUrl('show')).toBe(expected)
    })

    it('should build the show feed on a given host from a directory page', () => {
      const value = 'https://www.podomatic.com/podcasts/example-show'
      const params = { host: 'example-show.podomatic.com' }
      const expected = 'https://example-show.podomatic.com/rss2.xml'
      const pageFeeds = podomatic.forSite(value)

      expect(pageFeeds?.getFeedUrl('show', { values: params })).toBe(expected)
    })

    it('should build the show feed on the subdomain of a show label', () => {
      const value = {
        scheme: 'https',
        show: 'example-show',
      }
      const expected = 'https://example-show.podomatic.com/rss2.xml'

      expect(podomatic.getFeedUrl('show', { values: value })).toBe(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the show feed and its archive spelling', () => {
      const value = 'https://example-show.podomatic.com/'
      const expected: FeedSpellings = {
        uri: [
          'https://example-show.podomatic.com/rss2.xml',
          'https://example-show.podomatic.com/archive/rss2.xml',
        ],
        hint: { key: 'podomatic:show' },
      }
      const pageFeeds = podomatic.forSite(value)

      expect(pageFeeds?.getFeedSpellings('show')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should write an archive feed as the show feed', () => {
      const value = 'https://example-show.podomatic.com/archive/rss2.xml'
      const expected = 'https://example-show.podomatic.com/rss2.xml'

      expect(podomatic.getMainFeedUrl(value)).toBe(expected)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(podomatic, [value, value], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(podomatic.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
