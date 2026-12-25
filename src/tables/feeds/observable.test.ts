import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { observable } from './observable.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://api.observablehq.com/documents/public.rss', { key: 'observable:recent' }],
  ['https://api.observablehq.com/documents/trending.rss', { key: 'observable:trending' }],
  [
    'https://api.observablehq.com/collection/@acme/visualization.rss',
    { key: 'observable:collection' },
  ],
  ['https://api.observablehq.com/documents/@alice.rss', { key: 'observable:notebooks' }],
  ['http://api.observablehq.com/documents/@alice.rss', { key: 'observable:notebooks' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'http://api.observablehq.com/documents/public.rss',
    'http://api.observablehq.com/documents/public.rss',
  ],
  [
    'http://api.observablehq.com/documents/@alice.rss',
    'http://api.observablehq.com/documents/@alice.rss',
  ],
]

describe('observable', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(observable, [value, expected], false)
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://observablehq.com/@alice'

      expect(observable.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user feed path on the page host', () => {
      const value = 'https://observablehq.com/documents/@alice.rss'

      expect(observable.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user feed path on the www page host', () => {
      const value = 'https://www.observablehq.com/documents/@alice.rss'

      expect(observable.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user document without the rss extension', () => {
      const value = 'https://api.observablehq.com/documents/@alice'

      expect(observable.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a document feed without the @ of an owner', () => {
      const value = 'https://api.observablehq.com/documents/alice.rss'

      expect(observable.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a collection feed without a collection', () => {
      const value = 'https://api.observablehq.com/collection/@acme.rss'

      expect(observable.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/documents/@alice.rss'

      expect(observable.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(observable, [value, expected], false)
    })

    it('should keep a feed already on the api host over https', () => {
      const value = 'https://api.observablehq.com/documents/@alice.rss'

      expect(observable.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for a user feed path on the page host', () => {
      const value = 'http://observablehq.com/documents/@alice.rss'

      expect(observable.getMainFeedUrl(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the recent feed', () => {
      const value = observable.getFeedUrl('recent')
      const expected = 'https://api.observablehq.com/documents/public.rss'

      expect(value).toBe(expected)
    })

    it('should build the trending feed', () => {
      const value = observable.getFeedUrl('trending')
      const expected = 'https://api.observablehq.com/documents/trending.rss'

      expect(value).toBe(expected)
    })

    it('should build the collection feed of an owner', () => {
      const value = observable.getFeedUrl('collection', {
        values: {
          owner: 'acme',
          collection: 'visualization',
        },
      })
      const expected = 'https://api.observablehq.com/collection/@acme/visualization.rss'

      expect(value).toBe(expected)
    })

    it('should build the notebooks feed of an owner', () => {
      const value = observable.getFeedUrl('notebooks', { values: { owner: 'alice' } })
      const expected = 'https://api.observablehq.com/documents/@alice.rss'

      expect(value).toBe(expected)
    })
  })
})
