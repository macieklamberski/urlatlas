import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { reformal } from './reformal.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.reformal.ru/proj/rss', { key: 'reformal:feedback' }],
  ['http://example.reformal.ru/proj/rss', { key: 'reformal:feedback' }],
  ['https://example.reformal.ru/proj/rss?ia=12345', { key: 'reformal:feedback' }],
  ['http://example.reformal.ru/proj/rss?ia=12345', { key: 'reformal:feedback' }],
  ['https://example.idea.informer.com/proj/rss', { key: 'reformal:feedback' }],
  ['https://example.idea.informer.com/proj/rss?ia=12345', { key: 'reformal:feedback' }],
]

const feedMainUrls = [
  'http://example.reformal.ru/proj/rss',
  'https://example.reformal.ru/proj/rss?ia=12345',
]

const feedLeftAloneUrls = [
  'https://example.reformal.ru/proj/?ia=12345',
  'https://example.com/proj/rss',
]

describe('reformal', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(reformal, [value, expected], false)
    })

    it('should return undefined for an idea page', () => {
      const value = 'https://example.reformal.ru/proj/?ia=12345'

      expect(reformal.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the project home', () => {
      const value = 'https://example.reformal.ru/'

      expect(reformal.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the rss path outside proj', () => {
      const value = 'https://example.reformal.ru/rss'

      expect(reformal.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex domain', () => {
      const value = 'https://reformal.ru/proj/rss'

      expect(reformal.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the www host', () => {
      const value = 'https://www.reformal.ru/proj/rss'

      expect(reformal.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the idea.informer.com host', () => {
      const value = 'https://idea.informer.com/proj/rss'

      expect(reformal.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the www host of idea.informer.com', () => {
      const value = 'https://www.idea.informer.com/proj/rss'

      expect(reformal.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a nested subdomain', () => {
      const value = 'https://ideas.example.reformal.ru/proj/rss'

      expect(reformal.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another informer.com host', () => {
      const value = 'https://example.informer.com/proj/rss'

      expect(reformal.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/proj/rss'

      expect(reformal.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feedback feed of the project an idea page is on', () => {
      const value = 'https://example.reformal.ru/proj/?ia=123456'
      const expected = 'https://example.reformal.ru/proj/rss'
      const pageFeeds = reformal.forSite(value)

      expect(pageFeeds?.getFeedUrl('feedback')).toBe(expected)
    })

    it('should build the feedback feed of a project on idea.informer.com', () => {
      const value = 'https://example.idea.informer.com/'
      const expected = 'https://example.idea.informer.com/proj/rss'
      const pageFeeds = reformal.forSite(value)

      expect(pageFeeds?.getFeedUrl('feedback')).toBe(expected)
    })

    it('should keep the scheme of an http project page', () => {
      const value = 'http://example.reformal.ru/'
      const expected = 'http://example.reformal.ru/proj/rss'
      const pageFeeds = reformal.forSite(value)

      expect(pageFeeds?.getFeedUrl('feedback')).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(reformal, [value, value], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(reformal.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should drop www in front of a project under http', () => {
      const value = 'http://www.example.reformal.ru/proj/rss'
      const expected = 'http://example.reformal.ru/proj/rss'

      expect(reformal.getMainFeedUrl(value)).toBe(expected)
    })
  })
})
