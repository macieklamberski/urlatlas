import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { aps } from './aps.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://feeds.aps.org/rss/recent/prl.xml', { key: 'aps:journal' }],
  ['http://feeds.aps.org/rss/recent/prl.xml', { key: 'aps:journal' }],
  ['https://feeds.aps.org/rss/accepted/prl.xml', { key: 'aps:accepted' }],
  ['https://feeds.aps.org/rss/prlsuggestions.xml', { key: 'aps:suggestions' }],
  ['https://feeds.aps.org/rss/recent/prlsuggestions.xml', { key: 'aps:suggestions' }],
  ['https://feeds.aps.org/rss/allsuggestions.xml', { key: 'aps:all-suggestions' }],
  ['https://feeds.aps.org/rss/tocsec/PRL-NuclearPhysics.xml', { key: 'aps:section' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://feeds.aps.org/rss/recent/prlsuggestions.xml',
    'https://feeds.aps.org/rss/prlsuggestions.xml',
  ],
  ['https://feeds.aps.org/rss/recent/prstab.xml', 'https://feeds.aps.org/rss/recent/prstab.xml'],
]

const feedLeftAloneUrls: Array<string> = [
  'https://feeds.aps.org/rss/recent/physics.xml',
  'https://feeds.aps.org/rss/topics/graphene.xml',
  'https://journals.aps.org/prl/',
  'https://journals.aps.org/feeds',
  'https://example.com/rss/recent/prl.xml',
]

describe('aps', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(aps, [value, expected], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(aps.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a journal', () => {
      const value = {
        scheme: 'https',
        journal: 'prl',
      }
      const expected = 'https://feeds.aps.org/rss/recent/prl.xml'

      expect(aps.getFeedUrl('journal', { values: value })).toBe(expected)
    })

    it('should build the feed of Physical Review Accelerators and Beams under its former code', () => {
      const value = {
        scheme: 'https',
        journal: 'prab',
      }
      const expected = 'https://feeds.aps.org/rss/recent/prstab.xml'

      expect(aps.getFeedUrl('journal', { values: value })).toBe(expected)
    })

    it('should build the feed of Physical Review Physics Education Research under its former code', () => {
      const value = {
        scheme: 'https',
        journal: 'prper',
      }
      const expected = 'https://feeds.aps.org/rss/recent/prstper.xml'

      expect(aps.getFeedUrl('journal', { values: value })).toBe(expected)
    })

    it('should build the feed of accepted papers', () => {
      const value = {
        scheme: 'https',
        journal: 'prl',
      }
      const expected = 'https://feeds.aps.org/rss/accepted/prl.xml'

      expect(aps.getFeedUrl('accepted', { values: value })).toBe(expected)
    })

    it('should build the feed of suggestions', () => {
      const value = {
        scheme: 'https',
        journal: 'prl',
      }
      const expected = 'https://feeds.aps.org/rss/prlsuggestions.xml'

      expect(aps.getFeedUrl('suggestions', { values: value })).toBe(expected)
    })

    it('should build the feed of all suggestions', () => {
      const value = { scheme: 'https' }
      const expected = 'https://feeds.aps.org/rss/allsuggestions.xml'

      expect(aps.getFeedUrl('all-suggestions', { values: value })).toBe(expected)
    })

    it('should build the feed of a section', () => {
      const value = {
        scheme: 'https',
        section: 'PRL-NuclearPhysics',
      }
      const expected = 'https://feeds.aps.org/rss/tocsec/PRL-NuclearPhysics.xml'

      expect(aps.getFeedUrl('section', { values: value })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as %s', (value, expected) => {
      expectMainFeedUrl(aps, [value, expected], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(aps.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
