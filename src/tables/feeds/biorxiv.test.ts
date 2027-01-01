import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { biorxiv } from './biorxiv.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://connect.biorxiv.org/biorxiv_xml.php?subject=neuroscience', { key: 'biorxiv:subject' }],
  ['http://connect.biorxiv.org/biorxiv_xml.php?subject=neuroscience', { key: 'biorxiv:subject' }],
  [
    'https://connect.medrxiv.org/medrxiv_xml.php?subject=oncology',
    { key: 'biorxiv:medrxiv-subject' },
  ],
  ['https://connect.biorxiv.org/biorxiv_xml.php?subject=all', { key: 'biorxiv:all' }],
  ['https://connect.medrxiv.org/medrxiv_xml.php?subject=all', { key: 'biorxiv:medrxiv-all' }],
  ['https://connect.biorxiv.org/relate/feed/181', { key: 'biorxiv:collection' }],
  ['https://connect.medrxiv.org/relate/feed/181', { key: 'biorxiv:medrxiv-collection' }],
  ['https://connect.biorxiv.org/group/feed/12', { key: 'biorxiv:channel' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://connect.biorxiv.org/biorxiv_xml.php?subject=cell_biology',
    'https://connect.biorxiv.org/biorxiv_xml.php?subject=cell_biology',
  ],
  [
    'http://connect.medrxiv.org/medrxiv_xml.php?subject=all',
    'http://connect.medrxiv.org/medrxiv_xml.php?subject=all',
  ],
]

const feedLeftAloneUrls: Array<string> = [
  'https://connect.biorxiv.org/biorxiv_xml.php',
  'https://connect.medrxiv.org/group/feed/12',
  'https://connect.biorxiv.org/medrxiv_xml.php?subject=oncology',
  'https://connect.biorxiv.org/news/feed',
  'https://connect.biorxiv.org/relate/content/181',
  'https://www.biorxiv.org/collection/neuroscience',
  'https://example.com/biorxiv_xml.php?subject=all',
]

describe('biorxiv', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(biorxiv, [value, expected], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(biorxiv.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a subject with underscores for the hyphens of its page', () => {
      const value = {
        scheme: 'https',
        subject: 'cell-biology',
      }
      const expected = 'https://connect.biorxiv.org/biorxiv_xml.php?subject=cell_biology'

      expect(biorxiv.getFeedUrl('subject', { values: value })).toBe(expected)
    })

    it('should build the feed of a medRxiv subject', () => {
      const value = {
        scheme: 'https',
        subject: 'infectious_diseases',
      }
      const expected = 'https://connect.medrxiv.org/medrxiv_xml.php?subject=infectious_diseases'

      expect(biorxiv.getFeedUrl('medrxiv-subject', { values: value })).toBe(expected)
    })

    it('should build the feed of the medRxiv subject that its page names in full', () => {
      const value = {
        scheme: 'https',
        subject: 'endocrinology-including-diabetes-mellitus-and-metabolic-disease',
      }
      const expected = 'https://connect.medrxiv.org/medrxiv_xml.php?subject=endocrinology'

      expect(biorxiv.getFeedUrl('medrxiv-subject', { values: value })).toBe(expected)
    })

    it('should build the feed of all medRxiv preprints', () => {
      const value = { scheme: 'https' }
      const expected = 'https://connect.medrxiv.org/medrxiv_xml.php?subject=all'

      expect(biorxiv.getFeedUrl('medrxiv-all', { values: value })).toBe(expected)
    })

    it('should build the feed of a collection', () => {
      const value = {
        scheme: 'https',
        collectionId: '181',
      }
      const expected = 'https://connect.biorxiv.org/relate/feed/181'

      expect(biorxiv.getFeedUrl('collection', { values: value })).toBe(expected)
    })

    it('should build the feed of a medRxiv collection', () => {
      const value = {
        scheme: 'https',
        collectionId: '181',
      }
      const expected = 'https://connect.medrxiv.org/relate/feed/181'

      expect(biorxiv.getFeedUrl('medrxiv-collection', { values: value })).toBe(expected)
    })

    it('should build the feed of all bioRxiv preprints', () => {
      const value = { scheme: 'https' }
      const expected = 'https://connect.biorxiv.org/biorxiv_xml.php?subject=all'

      expect(biorxiv.getFeedUrl('all', { values: value })).toBe(expected)
    })

    it('should build the feed of a channel', () => {
      const value = {
        scheme: 'https',
        channelId: '12',
      }
      const expected = 'https://connect.biorxiv.org/group/feed/12'

      expect(biorxiv.getFeedUrl('channel', { values: value })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as %s', (value, expected) => {
      expectMainFeedUrl(biorxiv, [value, expected], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(biorxiv.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
