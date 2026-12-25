import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { neocities } from './neocities.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://neocities.org/site/alice.rss', { key: 'neocities:updates' }],
  ['http://neocities.org/site/alice.rss', { key: 'neocities:updates' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.neocities.org/site/alice.rss', { key: 'neocities:updates' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://neocities.org/site/alice.rss', 'http://neocities.org/site/alice.rss'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.neocities.org/site/alice.rss', 'https://neocities.org/site/alice.rss'],
  ['http://www.neocities.org/site/alice.rss', 'http://neocities.org/site/alice.rss'],
]

describe('neocities', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(neocities, [value, expected], false)
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://neocities.org/site/alice'

      expect(neocities.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed file outside the site path', () => {
      const value = 'https://neocities.org/alice.rss'

      expect(neocities.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a site file with another extension', () => {
      const value = 'https://neocities.org/site/alice.atom'

      expect(neocities.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed file on a site subdomain', () => {
      const value = 'https://alice.neocities.org/site/alice.rss'

      expect(neocities.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/site/alice.rss'

      expect(neocities.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(neocities, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(neocities, [value, expected], false)
    })

    it('should keep a feed already on neocities.org over https', () => {
      const value = 'https://neocities.org/site/alice.rss'

      expect(neocities.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for a feed file on a site subdomain', () => {
      const value = 'http://alice.neocities.org/site/alice.rss'

      expect(neocities.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(neocities, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the updates feed of a site', () => {
      const value = neocities.getFeedUrl('updates', { values: { username: 'example-site' } })
      const expected = 'https://neocities.org/site/example-site.rss'

      expect(value).toBe(expected)
    })
  })
})
