import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry, FeedHint, FeedSpellings } from '../../types.js'
import { deviantart } from './deviantart.js'

const feedClaimCases: Array<FeedClaimCase> = [
  [
    'https://backend.deviantart.com/rss.xml?type=deviation&q=by:alice%20sort:time%20meta:all',
    { key: 'deviantart:deviations' },
  ],
  [
    'https://backend.deviantart.com/rss.xml?type=deviation&q=gallery:alice/54361670',
    { key: 'deviantart:gallery' },
  ],
  [
    'https://backend.deviantart.com/rss.xml?type=deviation&q=favby:alice',
    { key: 'deviantart:favorites' },
  ],
  ['https://backend.deviantart.com/rss.xml?type=deviation&q=tag:green', { key: 'deviantart:tag' }],
  ['https://backend.deviantart.com/rss.xml?type=journal&q=by:alice', { key: 'deviantart:journal' }],
  ['https://backend.deviantart.com/rss.xml?q=special:dd', { key: 'deviantart:daily-deviations' }],
]

const feedEncodedCases: Array<FeedClaimCase> = [
  [
    'https://backend.deviantart.com/rss.xml?type=deviation&q=by%3Aalice%20sort%3Atime%20meta%3Aall',
    { key: 'deviantart:deviations' },
  ],
  [
    'https://backend.deviantart.com/rss.xml?type=deviation&q=by:alice+sort:time+meta:all',
    { key: 'deviantart:deviations' },
  ],
  [
    'https://backend.deviantart.com/rss.xml?type=deviation&q=gallery%3Aalice%2F30811007',
    { key: 'deviantart:gallery' },
  ],
  [
    'https://backend.deviantart.com/rss.xml?q=gallery%3Aalice%2F12345',
    { key: 'deviantart:gallery' },
  ],
  [
    'https://backend.deviantart.com/rss.xml?type=deviation&q=favby%3Aalice',
    { key: 'deviantart:favorites' },
  ],
  [
    'https://backend.deviantart.com/rss.xml?type=deviation&q=tag%3Aaliens',
    { key: 'deviantart:tag' },
  ],
  ['https://backend.deviantart.com/rss.xml?q=special%3Add', { key: 'deviantart:daily-deviations' }],
]

const feedDeviationsSpellings = [
  'https://backend.deviantart.com/rss.xml?type=deviation&q=by:alice',
  'https://backend.deviantart.com/rss.xml?q=by%3Aalice&type=gallery',
  'https://backend.deviantart.com/rss.xml?q=by%3Aalice',
  'https://backend.deviantart.com/rss.xml?order=5&q=by%3Aalice',
  'https://backend.deviantart.com/rss.xml?q=gallery%3Aalice',
  'http://backend.deviantart.com/rss.xml?q=by%3Aalice&type=gallery',
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://backend.deviantart.com/rss.xml?type=deviation&q=by:alice',
    'https://backend.deviantart.com/rss.xml?type=deviation&q=by:alice%20sort:time%20meta:all',
  ],
  [
    'https://backend.deviantart.com/rss.xml?type=gallery&q=by:alice',
    'https://backend.deviantart.com/rss.xml?type=deviation&q=by:alice%20sort:time%20meta:all',
  ],
  [
    'https://backend.deviantart.com/rss.xml?q=by:alice',
    'https://backend.deviantart.com/rss.xml?type=deviation&q=by:alice%20sort:time%20meta:all',
  ],
  [
    'https://backend.deviantart.com/rss.xml?q=gallery:alice',
    'https://backend.deviantart.com/rss.xml?type=deviation&q=by:alice%20sort:time%20meta:all',
  ],
  [
    'https://backend.deviantart.com/rss.xml?q=gallery:alice/12345',
    'https://backend.deviantart.com/rss.xml?type=deviation&q=gallery:alice/12345',
  ],
  [
    'https://backend.deviantart.com/rss.xml?q=tag:green',
    'https://backend.deviantart.com/rss.xml?type=deviation&q=tag:green',
  ],
  [
    'https://backend.deviantart.com/rss.xml?q=favby:alice',
    'https://backend.deviantart.com/rss.xml?type=deviation&q=favby:alice',
  ],
  [
    'https://backend.deviantart.com/rss.xml?type=deviation&q=special:dd',
    'https://backend.deviantart.com/rss.xml?q=special:dd',
  ],
  [
    'http://backend.deviantart.com/rss.xml?q=special:dd',
    'http://backend.deviantart.com/rss.xml?q=special:dd',
  ],
  [
    'https://backend.deviantart.com/rss.xml?type=deviation&q=tag:green',
    'https://backend.deviantart.com/rss.xml?type=deviation&q=tag:green',
  ],
  [
    'https://backend.deviantart.com/rss.xml?type=journal&q=by:alice',
    'https://backend.deviantart.com/rss.xml?type=journal&q=by:alice',
  ],
]

describe('deviantart', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(deviantart, [value, expected], false)
    })

    it.each(feedEncodedCases)('should return the hint of the encoded %s', (value, expected) => {
      expectFeedHint(deviantart, [value, expected], false)
    })

    it.each(feedDeviationsSpellings)('should return the deviations hint for %s', (value) => {
      expectFeedHint(deviantart, [value, { key: 'deviantart:deviations' }], false)
    })

    it('should return the gallery hint for a folder feed without the deviation type', () => {
      const value = 'https://backend.deviantart.com/rss.xml?q=gallery:alice/12345'
      const expected: FeedHint = { key: 'deviantart:gallery' }

      expect(deviantart.getFeedHint(value)).toEqual(expected)
    })

    it('should return the journal hint for a journal feed beside another parameter', () => {
      const value = 'https://backend.deviantart.com/rss.xml?formatted=1&q=by%3Aalice&type=journal'
      const expected: FeedHint = { key: 'deviantart:journal' }

      expect(deviantart.getFeedHint(value)).toEqual(expected)
    })

    it('should return the daily deviations hint for the feed with the deviation type', () => {
      const value = 'https://backend.deviantart.com/rss.xml?type=deviation&q=special:dd'
      const expected: FeedHint = { key: 'deviantart:daily-deviations' }

      expect(deviantart.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for the journal query that serves the Popular feed', () => {
      const value = 'https://backend.deviantart.com/rss.xml?q=journal:alice'

      expect(deviantart.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an encoded journal query with the deviation type', () => {
      const value = 'https://backend.deviantart.com/rss.xml?type=deviation&q=journal%3Aalice'

      expect(deviantart.getFeedHint(value)).toBeUndefined()
    })

    it('should return the tag hint for a tag feed without the deviation type', () => {
      const value = 'https://backend.deviantart.com/rss.xml?q=tag:aliens'
      const expected: FeedHint = { key: 'deviantart:tag' }

      expect(deviantart.getFeedHint(value)).toEqual(expected)
    })

    it('should return the favorites hint for a favorites feed without the deviation type', () => {
      const value = 'https://backend.deviantart.com/rss.xml?q=favby:alice'
      const expected: FeedHint = { key: 'deviantart:favorites' }

      expect(deviantart.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a second type no row of the path lists', () => {
      const value =
        'https://backend.deviantart.com/rss.xml?type=deviation&q=tag:landscape&type=journal'

      expect(deviantart.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path without a query', () => {
      const value = 'https://backend.deviantart.com/rss.xml'

      expect(deviantart.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on the www host', () => {
      const value = 'https://www.deviantart.com/rss.xml?type=deviation&q=tag:aliens'

      expect(deviantart.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://www.deviantart.com/alice'

      expect(deviantart.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on another host', () => {
      const value = 'https://example.com/rss.xml?type=deviation&q=tag:aliens'

      expect(deviantart.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the deviations feed of a user with the sort and meta terms', () => {
      const value = { username: 'alice' }
      const expected =
        'https://backend.deviantart.com/rss.xml?type=deviation&q=by:alice%20sort:time%20meta:all'

      expect(deviantart.getFeedUrl('deviations', { values: value })).toBe(expected)
    })

    it('should build the gallery feed of a folder', () => {
      const value = {
        username: 'alice',
        folderId: '123456',
      }
      const expected =
        'https://backend.deviantart.com/rss.xml?type=deviation&q=gallery:alice/123456'

      expect(deviantart.getFeedUrl('gallery', { values: value })).toBe(expected)
    })

    it('should build the favorites feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://backend.deviantart.com/rss.xml?type=deviation&q=favby:alice'

      expect(deviantart.getFeedUrl('favorites', { values: value })).toBe(expected)
    })

    it('should build the tag feed', () => {
      const value = { tag: 'photography' }
      const expected = 'https://backend.deviantart.com/rss.xml?type=deviation&q=tag:photography'

      expect(deviantart.getFeedUrl('tag', { values: value })).toBe(expected)
    })

    it('should build the journal feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://backend.deviantart.com/rss.xml?type=journal&q=by:alice'

      expect(deviantart.getFeedUrl('journal', { values: value })).toBe(expected)
    })

    it('should build the daily deviations feed', () => {
      const value = 'daily-deviations'
      const expected = 'https://backend.deviantart.com/rss.xml?q=special:dd'

      expect(deviantart.getFeedUrl(value)).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the favorites feed with its hint', () => {
      const value = { username: 'alice' }
      const expected: FeedEntry = {
        uri: 'https://backend.deviantart.com/rss.xml?type=deviation&q=favby:alice',
        hint: { key: 'deviantart:favorites' },
      }

      expect(deviantart.getFeedEntry('favorites', { values: value })).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the five spellings of a deviations feed', () => {
      const value = { username: 'alice' }
      const expected: FeedSpellings = {
        uri: [
          'https://backend.deviantart.com/rss.xml?type=deviation&q=by:alice%20sort:time%20meta:all',
          'https://backend.deviantart.com/rss.xml?type=deviation&q=by:alice',
          'https://backend.deviantart.com/rss.xml?type=gallery&q=by:alice',
          'https://backend.deviantart.com/rss.xml?q=by:alice',
          'https://backend.deviantart.com/rss.xml?q=gallery:alice',
        ],
        hint: { key: 'deviantart:deviations' },
      }

      expect(deviantart.getFeedSpellings('deviations', { values: value })).toEqual(expected)
    })

    it('should return a folder feed with and without the deviation type', () => {
      const value = {
        username: 'alice',
        folderId: '123456',
      }
      const expected: FeedSpellings = {
        uri: [
          'https://backend.deviantart.com/rss.xml?type=deviation&q=gallery:alice/123456',
          'https://backend.deviantart.com/rss.xml?q=gallery:alice/123456',
        ],
        hint: { key: 'deviantart:gallery' },
      }

      expect(deviantart.getFeedSpellings('gallery', { values: value })).toEqual(expected)
    })

    it('should return the daily deviations feed without and with the deviation type', () => {
      const value = 'daily-deviations'
      const expected: FeedSpellings = {
        uri: [
          'https://backend.deviantart.com/rss.xml?q=special:dd',
          'https://backend.deviantart.com/rss.xml?type=deviation&q=special:dd',
        ],
        hint: { key: 'deviantart:daily-deviations' },
      }

      expect(deviantart.getFeedSpellings(value)).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(deviantart, [value, expected], false)
    })

    it('should write a deviations feed as the table builds it as its main URL', () => {
      const value =
        'https://backend.deviantart.com/rss.xml?type=deviation&q=by:alice%20sort:time%20meta:all'
      const expected =
        'https://backend.deviantart.com/rss.xml?type=deviation&q=by:alice%20sort:time%20meta:all'

      expect(deviantart.getMainFeedUrl(value)).toBe(expected)
    })

    it('should keep the daily deviations feed', () => {
      const value = 'https://backend.deviantart.com/rss.xml?q=special:dd'

      expect(deviantart.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for the journal query that serves the Popular feed', () => {
      const value = 'https://backend.deviantart.com/rss.xml?q=journal:alice'

      expect(deviantart.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
