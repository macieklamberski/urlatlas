import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { simplecast } from './simplecast.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://feeds.simplecast.com/Ab3cDe9F', { key: 'simplecast:podcast' }],
  ['https://feeds.simplecast.com/_Ab3c_D_', { key: 'simplecast:podcast' }],
  ['http://feeds.simplecast.com/Ab3cDe9F', { key: 'simplecast:podcast' }],
  ['https://rss.simplecast.com/podcasts/4789/rss', { key: 'simplecast:podcast' }],
  ['http://rss.simplecast.com/podcasts/4789/rss', { key: 'simplecast:podcast' }],
]

const refusedFeedValues: Array<string> = [
  'https://feeds.simplecast.com/robots.txt',
  'https://feeds.simplecast.com/',
  'https://rss.simplecast.com/podcasts/alice/rss',
  'https://rss.simplecast.com/podcasts/4789/podcast',
  'https://alice.simplecast.com/',
  'https://example.com/Ab3cDe9F',
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://feeds.simplecast.com/Ab3cDe9F', 'http://feeds.simplecast.com/Ab3cDe9F'],
  ['http://rss.simplecast.com/podcasts/4789/rss', 'http://rss.simplecast.com/podcasts/4789/rss'],
]

describe('simplecast', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(simplecast, [value, expected], false)
    })

    it.each(refusedFeedValues)('should return undefined for %s', (value) => {
      expect(simplecast.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a token with a trailing slash', () => {
      const value = 'https://feeds.simplecast.com/Ab3cDe9F/'

      expect(simplecast.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the podcast feed of a token', () => {
      const value = { token: 'Ab3cDe9F' }
      const expected = 'https://feeds.simplecast.com/Ab3cDe9F'

      expect(simplecast.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should return undefined for the podcast feed of a show label alone', () => {
      const value = { show: 'alice' }

      expect(simplecast.getFeedUrl('podcast', { values: value })).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(simplecast, [value, expected], false)
    })

    it('should keep a legacy feed on its own URL', () => {
      const value = 'https://rss.simplecast.com/podcasts/4789/rss'

      expect(simplecast.getMainFeedUrl(value)).toBe(value)
    })
  })
})
