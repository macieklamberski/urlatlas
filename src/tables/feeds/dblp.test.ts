import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { dblp } from './dblp.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://dblp.org/feed/streams/conf/igarss.rss', { key: 'dblp:venue' }],
  ['https://dblp.org/feed/streams/journals/csur.rss', { key: 'dblp:venue' }],
  ['https://dblp.org/pid/10/3248.rss', { key: 'dblp:person' }],
  ['https://dblp.org/feed/new.rss', { key: 'dblp:updates' }],
  ['https://dblp.org/feed/', { key: 'dblp:updates' }],
  ['http://dblp.org/feed/new.rss', { key: 'dblp:updates' }],
  ['https://dblp.uni-trier.de/pid/10/3248.rss', { key: 'dblp:person' }],
  ['https://dblp.uni-trier.de/feed/streams/conf/igarss.rss', { key: 'dblp:venue' }],
  ['https://dblp.uni-trier.de/feed/new.rss', { key: 'dblp:updates' }],
  ['http://dblp.uni-trier.de/pid/10/3248.rss', { key: 'dblp:person' }],
  ['https://dblp.uni-trier.de/feed/', { key: 'dblp:updates' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.dblp.org/feed/new.rss', { key: 'dblp:updates' }],
  ['https://www.dblp.uni-trier.de/feed/new.rss', { key: 'dblp:updates' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://dblp.org/feed/', 'https://dblp.org/feed/new.rss'],
  ['http://dblp.org/feed/new.rss', 'http://dblp.org/feed/new.rss'],
  ['http://dblp.org/pid/10/3248.rss', 'http://dblp.org/pid/10/3248.rss'],
  ['https://dblp.uni-trier.de/pid/10/3248.rss', 'https://dblp.org/pid/10/3248.rss'],
  [
    'https://dblp.uni-trier.de/feed/streams/conf/igarss.rss',
    'https://dblp.org/feed/streams/conf/igarss.rss',
  ],
  ['https://dblp.uni-trier.de/feed/', 'https://dblp.org/feed/new.rss'],
  ['http://dblp.uni-trier.de/pid/10/3248.rss', 'http://dblp.org/pid/10/3248.rss'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.dblp.org/feed/new.rss', 'https://dblp.org/feed/new.rss'],
  ['https://www.dblp.uni-trier.de/feed/new.rss', 'https://dblp.org/feed/new.rss'],
]

const feedLeftAloneUrls = [
  'https://dblp.org/feed/streams/series/lncs.rss',
  'https://dblp.org/pid/10/3248.html',
  'https://example.com/feed/new.rss',
]

describe('dblp', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(dblp, [value, expected], false)
    })

    it('should return undefined for a series stream feed', () => {
      const value = 'https://dblp.org/feed/streams/series/lncs.rss'

      expect(dblp.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a person page', () => {
      const value = 'https://dblp.org/pid/10/3248.html'

      expect(dblp.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(dblp, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a conference', () => {
      const value = {
        type: 'conf',
        venue: 'igarss',
      }
      const expected = 'https://dblp.org/feed/streams/conf/igarss.rss'

      expect(dblp.getFeedUrl('venue', { values: value })).toBe(expected)
    })

    it('should build the feed of a journal', () => {
      const value = {
        type: 'journals',
        venue: 'csur',
      }
      const expected = 'https://dblp.org/feed/streams/journals/csur.rss'

      expect(dblp.getFeedUrl('venue', { values: value })).toBe(expected)
    })

    it('should return undefined for a series', () => {
      const value = {
        type: 'series',
        venue: 'lncs',
      }

      expect(dblp.getFeedUrl('venue', { values: value })).toBeUndefined()
    })

    it('should build the feed of a person', () => {
      const value = {
        group: '10',
        personId: '3248',
      }
      const expected = 'https://dblp.org/pid/10/3248.rss'

      expect(dblp.getFeedUrl('person', { values: value })).toBe(expected)
    })

    it('should build the updates feed', () => {
      const expected = 'https://dblp.org/feed/new.rss'

      expect(dblp.getFeedUrl('updates')).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(dblp, [value, expected], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(dblp.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(dblp, [value, expected], true)
      })
    })
  })
})
