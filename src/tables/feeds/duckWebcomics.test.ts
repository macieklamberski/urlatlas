import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase } from '../../platforms/cases.js'
import { expectFeedHint } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
import { duckWebcomics } from './duckWebcomics.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.theduckwebcomics.com/hats/rss/', { key: 'duck-webcomics:comic' }],
  ['https://theduckwebcomics.com/hats/rss/', { key: 'duck-webcomics:comic' }],
  ['http://theduckwebcomics.com/hats/rss/', { key: 'duck-webcomics:comic' }],
  ['http://www.theduckwebcomics.com/hats/rss/', { key: 'duck-webcomics:comic' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.theduckwebcomics.com/Alice_Tales/rss/', { key: 'duck-webcomics:comic' }],
  ['https://theduckwebcomics.com/hats/rss', { key: 'duck-webcomics:comic' }],
]

describe('duckWebcomics', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(duckWebcomics, [value, expected], false)
    })

    it('should return undefined for a comic page', () => {
      const value = 'https://www.theduckwebcomics.com/hats/'

      expect(duckWebcomics.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a strip page', () => {
      const value = 'https://www.theduckwebcomics.com/HaTs/4960244/'

      expect(duckWebcomics.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path with no comic', () => {
      const value = 'https://www.theduckwebcomics.com/rss/'

      expect(duckWebcomics.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a comic feed', () => {
      const value = 'https://www.theduckwebcomics.com/hats/rss/extra/'

      expect(duckWebcomics.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another subdomain', () => {
      const value = 'https://m.theduckwebcomics.com/hats/rss/'

      expect(duckWebcomics.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/hats/rss/'

      expect(duckWebcomics.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a comic name with a dot', () => {
      const value = 'https://www.theduckwebcomics.com/favicon.ico/rss/'

      expect(duckWebcomics.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(duckWebcomics, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the comic feed on the host of a strip page', () => {
      const value = 'https://theduckwebcomics.com/Alice_Tales/1234567/'
      const params = { comic: 'Alice_Tales' }
      const expected = 'https://theduckwebcomics.com/alice_tales/rss/'
      const pageFeeds = duckWebcomics.forSite(value)

      expect(pageFeeds?.getFeedUrl('comic', { values: params })).toBe(expected)
    })

    it('should keep the scheme and the www host of an http page', () => {
      const value = 'http://www.theduckwebcomics.com/Alice_Tales/'
      const params = { comic: 'Alice_Tales' }
      const expected = 'http://www.theduckwebcomics.com/alice_tales/rss/'
      const pageFeeds = duckWebcomics.forSite(value)

      expect(pageFeeds?.getFeedUrl('comic', { values: params })).toBe(expected)
    })

    it('should write the comic in lowercase', () => {
      const value = 'https://www.theduckwebcomics.com/Alice_Tales/'
      const params = { comic: 'Alice_Tales' }
      const expected = 'https://www.theduckwebcomics.com/alice_tales/rss/'
      const pageFeeds = duckWebcomics.forSite(value)

      expect(pageFeeds?.getFeedUrl('comic', { values: params })).toBe(expected)
    })

    it('should return undefined for a comic name with a dot', () => {
      const value = 'https://www.theduckwebcomics.com/favicon.ico'
      const params = { comic: 'favicon.ico' }
      const pageFeeds = duckWebcomics.forSite(value)

      expect(pageFeeds?.getFeedUrl('comic', { values: params })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the comic feed with its hint', () => {
      const value = 'https://www.theduckwebcomics.com/Alice_Tales/'
      const params = { comic: 'Alice_Tales' }
      const expected: FeedEntry = {
        uri: 'https://www.theduckwebcomics.com/alice_tales/rss/',
        hint: { key: 'duck-webcomics:comic' },
      }
      const pageFeeds = duckWebcomics.forSite(value)

      expect(pageFeeds?.getFeedEntry('comic', { values: params })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should write the comic of a feed in lowercase', () => {
      const value = 'https://www.theduckwebcomics.com/Alice_Tales/rss/'
      const expected = 'https://www.theduckwebcomics.com/alice_tales/rss/'

      expect(duckWebcomics.getMainFeedUrl(value)).toBe(expected)
    })

    it('should keep a comic feed on the www host over https', () => {
      const value = 'https://www.theduckwebcomics.com/hats/rss/'

      expect(duckWebcomics.getMainFeedUrl(value)).toBe(value)
    })

    it('should keep a comic feed on the bare host over http', () => {
      const value = 'http://theduckwebcomics.com/hats/rss/'

      expect(duckWebcomics.getMainFeedUrl(value)).toBe(value)
    })

    it('should write a comic feed without the trailing slash as its main URL', () => {
      const value = 'http://www.theduckwebcomics.com/hats/rss'
      const expected = 'http://www.theduckwebcomics.com/hats/rss/'

      expect(duckWebcomics.getMainFeedUrl(value)).toBe(expected)
    })
  })
})
