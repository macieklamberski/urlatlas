import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedHint } from '../../types.js'
import { flipboard } from './flipboard.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://flipboard.com/@BobWrites.rss', { key: 'flipboard:profile' }],
  ['http://flipboard.com/@AliceDrives.rss', { key: 'flipboard:profile' }],
  [
    'https://flipboard.com/@davesaves/quiet-coastal-towns-worth-a-long-weekend-m7q2xk9vd4rt8bn3.rss',
    { key: 'flipboard:magazine' },
  ],
  [
    'https://flipboard.com/@carol3abc/cocina-espa%C3%B1ola-de-invierno-q4v8kz2mw.rss',
    { key: 'flipboard:magazine' },
  ],
  ['https://flipboard.com/topic/africanculture.rss', { key: 'flipboard:topic' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.flipboard.com/@AliceDrives.rss', { key: 'flipboard:profile' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://flipboard.com/@AliceDrives.rss', 'http://flipboard.com/@AliceDrives.rss'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.flipboard.com/@AliceDrives.rss', 'https://flipboard.com/@AliceDrives.rss'],
]

const feedMainUrls = [
  'https://flipboard.com/@carol3abc/cocina-espa%C3%B1ola-de-invierno-q4v8kz2mw.rss',
]

const feedLeftAloneUrls = ['https://flipboard.com/@BobWrites', 'https://example.com/@BobWrites.rss']

describe('flipboard', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(flipboard, [value, expected], false)
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://flipboard.com/@BobWrites'

      expect(flipboard.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a magazine page', () => {
      const value = 'https://flipboard.com/@erincooks/sourdough-k3w8q2xvr'

      expect(flipboard.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a topic page', () => {
      const value = 'https://flipboard.com/topic/africanculture'

      expect(flipboard.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an article page', () => {
      const value = 'https://flipboard.com/@erincooks/sourdough-k3w8q2xvr/a-lx3ygqVrTUGLodLkg_7x2g'

      expect(flipboard.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an article path that ends in .rss', () => {
      const value =
        'https://flipboard.com/@erincooks/sourdough-k3w8q2xvr/a-lx3ygqVrTUGLodLkg_7x2g.rss'

      expect(flipboard.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path without the @ of a profile', () => {
      const value = 'https://flipboard.com/BobWrites.rss'

      expect(flipboard.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on another host', () => {
      const value = 'https://example.com/@BobWrites.rss'

      expect(flipboard.getFeedHint(value)).toBeUndefined()
    })

    it('should return the profile hint for a feed path under a profile tab', () => {
      const value = 'https://flipboard.com/@BobWrites/followers.rss'
      const expected: FeedHint = { key: 'flipboard:profile' }

      expect(flipboard.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a topic feed with its route in another letter case', () => {
      const value = 'https://flipboard.com/Topic/aiart.rss'

      expect(flipboard.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(flipboard, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a profile', () => {
      const value = { username: 'BobWrites' }
      const expected = 'https://flipboard.com/@BobWrites.rss'

      expect(flipboard.getFeedUrl('profile', { values: value })).toBe(expected)
    })

    it('should build the feed of a magazine', () => {
      const value = {
        username: 'erincooks',
        magazine: 'sourdough-k3w8q2xvr',
      }
      const expected = 'https://flipboard.com/@erincooks/sourdough-k3w8q2xvr.rss'

      expect(flipboard.getFeedUrl('magazine', { values: value })).toBe(expected)
    })

    it('should build the feed of a topic', () => {
      const value = { topic: 'africanculture' }
      const expected = 'https://flipboard.com/topic/africanculture.rss'

      expect(flipboard.getFeedUrl('topic', { values: value })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(flipboard, [value, expected], false)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(flipboard, [value, value], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(flipboard.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should write a feed path under a profile tab as the profile feed', () => {
      const value = 'https://www.flipboard.com/@BobWrites/magazines.rss'
      const expected = 'https://flipboard.com/@BobWrites.rss'

      expect(flipboard.getMainFeedUrl(value)).toBe(expected)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(flipboard, [value, expected], true)
      })
    })
  })
})
