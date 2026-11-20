import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { duckWebcomics } from './duckWebcomics.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://www.theduckwebcomics.com/hats/rss/', { key: 'duck-webcomics:comic' }],
  ['https://www.theduckwebcomics.com/Alice_Tales/rss/', { key: 'duck-webcomics:comic' }],
  ['https://theduckwebcomics.com/hats/rss/', { key: 'duck-webcomics:comic' }],
  ['https://theduckwebcomics.com/hats/rss', { key: 'duck-webcomics:comic' }],
  ['http://theduckwebcomics.com/hats/rss/', { key: 'duck-webcomics:comic' }],
  ['http://www.theduckwebcomics.com/hats/rss/', { key: 'duck-webcomics:comic' }],
]

describe('duckWebcomics', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(duckWebcomics.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a comic page', () => {
      const value = 'https://www.theduckwebcomics.com/hats/'

      expect(duckWebcomics.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a strip page', () => {
      const value = 'https://www.theduckwebcomics.com/HaTs/4960244/'

      expect(duckWebcomics.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path with no comic', () => {
      const value = 'https://www.theduckwebcomics.com/rss/'

      expect(duckWebcomics.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a comic feed', () => {
      const value = 'https://www.theduckwebcomics.com/hats/rss/extra/'

      expect(duckWebcomics.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another subdomain', () => {
      const value = 'https://m.theduckwebcomics.com/hats/rss/'

      expect(duckWebcomics.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/hats/rss/'

      expect(duckWebcomics.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a comic name with a dot', () => {
      const value = 'https://www.theduckwebcomics.com/favicon.ico/rss/'

      expect(duckWebcomics.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the comic feed on the host of a strip page', () => {
      const value = 'https://theduckwebcomics.com/Alice_Tales/1234567/'
      const params = { comic: 'Alice_Tales' }
      const expected = 'https://theduckwebcomics.com/Alice_Tales/rss/'
      const pageFeeds = duckWebcomics.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('comic', params)).toBe(expected)
    })

    it('should keep the scheme and the www host of an http page', () => {
      const value = 'http://www.theduckwebcomics.com/Alice_Tales/'
      const params = { comic: 'Alice_Tales' }
      const expected = 'http://www.theduckwebcomics.com/Alice_Tales/rss/'
      const pageFeeds = duckWebcomics.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('comic', params)).toBe(expected)
    })

    it('should spell the comic as given, not as the page URL does', () => {
      const value = 'https://www.theduckwebcomics.com/alice_tales/'
      const params = { comic: 'Alice_Tales' }
      const expected = 'https://www.theduckwebcomics.com/Alice_Tales/rss/'
      const pageFeeds = duckWebcomics.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('comic', params)).toBe(expected)
    })

    it('should return undefined for a page without a comic', () => {
      const value = 'https://www.theduckwebcomics.com/'
      const pageFeeds = duckWebcomics.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('comic')).toBeUndefined()
    })

    it('should return undefined for a comic name with a dot', () => {
      const value = 'https://www.theduckwebcomics.com/favicon.ico'
      const params = { comic: 'favicon.ico' }
      const pageFeeds = duckWebcomics.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('comic', params)).toBeUndefined()
    })

    it('should return undefined for a comic without the page of the site', () => {
      const value = { comic: 'Alice_Tales' }

      expect(duckWebcomics.feeds.getFeedUrl('comic', value)).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the comic feed with its hint', () => {
      const value = 'https://www.theduckwebcomics.com/Alice_Tales/'
      const params = { comic: 'Alice_Tales' }
      const expected: FeedEntry = {
        uri: 'https://www.theduckwebcomics.com/Alice_Tales/rss/',
        hint: { key: 'duck-webcomics:comic' },
      }
      const pageFeeds = duckWebcomics.feeds.forUrl(value)

      expect(pageFeeds?.getFeedEntry('comic', params)).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a comic feed on the www host over https', () => {
      const value = 'https://www.theduckwebcomics.com/hats/rss/'

      expect(getMainFeedUrl(value, [duckWebcomics])).toBeUndefined()
    })

    it('should return undefined for a comic feed on the bare host over http', () => {
      const value = 'http://theduckwebcomics.com/hats/rss/'

      expect(getMainFeedUrl(value, [duckWebcomics])).toBeUndefined()
    })

    it('should return undefined for a comic feed without the trailing slash', () => {
      const value = 'http://www.theduckwebcomics.com/hats/rss'

      expect(getMainFeedUrl(value, [duckWebcomics])).toBeUndefined()
    })
  })
})
