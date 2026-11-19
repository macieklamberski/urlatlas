import { describe, expect, it } from 'bun:test'
import type { FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { observable } from './observable.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://api.observablehq.com/documents/public.rss', { key: 'observable:recent' }],
  ['https://api.observablehq.com/documents/trending.rss', { key: 'observable:trending' }],
  [
    'https://api.observablehq.com/collection/@acme/visualization.rss',
    { key: 'observable:collection' },
  ],
  ['https://api.observablehq.com/documents/@alice.rss', { key: 'observable:notebooks' }],
  ['http://api.observablehq.com/documents/@alice.rss', { key: 'observable:notebooks' }],
]

const mainUrlCases: Array<[string, string]> = [
  [
    'http://api.observablehq.com/documents/public.rss',
    'https://api.observablehq.com/documents/public.rss',
  ],
  [
    'http://api.observablehq.com/documents/@alice.rss',
    'https://api.observablehq.com/documents/@alice.rss',
  ],
]

describe('observable', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(observable.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://observablehq.com/@alice'

      expect(observable.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user feed path on the page host', () => {
      const value = 'https://observablehq.com/documents/@alice.rss'

      expect(observable.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user feed path on the www page host', () => {
      const value = 'https://www.observablehq.com/documents/@alice.rss'

      expect(observable.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user document without the rss extension', () => {
      const value = 'https://api.observablehq.com/documents/@alice'

      expect(observable.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a document feed without the @ of an owner', () => {
      const value = 'https://api.observablehq.com/documents/alice.rss'

      expect(observable.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a collection feed without a collection', () => {
      const value = 'https://api.observablehq.com/collection/@acme.rss'

      expect(observable.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/documents/@alice.rss'

      expect(observable.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(mainUrlCases)('should write %s as its main URL', (value, expected) => {
      expect(getMainFeedUrl(value, [observable])).toBe(expected)
    })

    it('should return undefined for a feed already on the api host over https', () => {
      const value = 'https://api.observablehq.com/documents/@alice.rss'

      expect(getMainFeedUrl(value, [observable])).toBeUndefined()
    })

    it('should return undefined for a user feed path on the page host', () => {
      const value = 'http://observablehq.com/documents/@alice.rss'

      expect(getMainFeedUrl(value, [observable])).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the recent feed', () => {
      const value = observable.feeds.getFeedUrl('recent')
      const expected = 'https://api.observablehq.com/documents/public.rss'

      expect(value).toBe(expected)
    })

    it('should build the trending feed', () => {
      const value = observable.feeds.getFeedUrl('trending')
      const expected = 'https://api.observablehq.com/documents/trending.rss'

      expect(value).toBe(expected)
    })

    it('should build the collection feed of an owner', () => {
      const value = observable.feeds.getFeedUrl('collection', {
        owner: 'acme',
        collection: 'visualization',
      })
      const expected = 'https://api.observablehq.com/collection/@acme/visualization.rss'

      expect(value).toBe(expected)
    })

    it('should encode a space in a collection name', () => {
      const value = observable.feeds.getFeedUrl('collection', {
        owner: 'acme',
        collection: 'data viz',
      })
      const expected = 'https://api.observablehq.com/collection/@acme/data%20viz.rss'

      expect(value).toBe(expected)
    })

    it('should build the notebooks feed of an owner', () => {
      const value = observable.feeds.getFeedUrl('notebooks', { owner: 'alice' })
      const expected = 'https://api.observablehq.com/documents/@alice.rss'

      expect(value).toBe(expected)
    })

    it('should return undefined for a collection feed without an owner', () => {
      const value = observable.feeds.getFeedUrl('collection', { collection: 'visualization' })

      expect(value).toBeUndefined()
    })

    it('should return undefined for a notebooks feed without an owner', () => {
      const value = observable.feeds.getFeedUrl('notebooks')

      expect(value).toBeUndefined()
    })
  })
})
