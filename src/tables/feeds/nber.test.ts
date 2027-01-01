import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { nber } from './nber.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://back.nber.org/rss/new.xml', { key: 'nber:papers' }],
  ['http://back.nber.org/rss/new.xml', { key: 'nber:papers' }],
  ['https://www.nber.org/rss/new.xml', { key: 'nber:papers' }],
  ['https://back.nber.org/rss/newefg.xml', { key: 'nber:program' }],
  ['https://www.nber.org/rss/newefg.xml', { key: 'nber:program' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://nber.org/rss/new.xml', { key: 'nber:papers' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.nber.org/rss/new.xml', 'https://back.nber.org/rss/new.xml'],
  ['https://www.nber.org/rss/newefg.xml', 'https://back.nber.org/rss/newefg.xml'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://nber.org/rss/new.xml', 'https://back.nber.org/rss/new.xml'],
]

const feedLeftAloneUrls: Array<string> = [
  'https://back.nber.org/rss/releases.xml',
  'https://back.nber.org/rss/digest.xml',
  'https://www.nber.org/papers',
  'https://example.com/rss/new.xml',
]

describe('nber', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(nber, [value, expected], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(nber.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(nber, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of new papers', () => {
      const value = { scheme: 'https' }
      const expected = 'https://back.nber.org/rss/new.xml'

      expect(nber.getFeedUrl('papers', { values: value })).toBe(expected)
    })

    it('should build the feed of a program by the name of its page', () => {
      const value = {
        scheme: 'https',
        program: 'economic-fluctuations-and-growth',
      }
      const expected = 'https://back.nber.org/rss/newefg.xml'

      expect(nber.getFeedUrl('program', { values: value })).toBe(expected)
    })

    it('should build the feed of a program by its code', () => {
      const value = {
        scheme: 'https',
        program: 'efg',
      }
      const expected = 'https://back.nber.org/rss/newefg.xml'

      expect(nber.getFeedUrl('program', { values: value })).toBe(expected)
    })

    it('should build nothing for a program with no feed', () => {
      const value = {
        scheme: 'https',
        program: 'example-working-group',
      }

      expect(nber.getFeedUrl('program', { values: value })).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as %s', (value, expected) => {
      expectMainFeedUrl(nber, [value, expected], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(nber.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as %s', (value, expected) => {
        expectMainFeedUrl(nber, [value, expected], true)
      })
    })
  })
})
