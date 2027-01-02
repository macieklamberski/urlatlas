import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { justia } from './justia.js'

type JustiaKey = Parameters<typeof justia.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  [
    'https://dockets.justia.com/docket/california/cacdce/2:1983cv04953/670482/feed',
    { key: 'justia:docket' },
  ],
  ['https://dockets.justia.com/docket/circuit-courts/ca1/16-1901/feed', { key: 'justia:docket' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://dockets.justia.com/docket/california/cacdce/2:1983cv04953/670482/feed',
    'https://dockets.justia.com/docket/california/cacdce/2:1983cv04953/670482/feed',
  ],
]

const feedBuildCases: Array<[JustiaKey, UrlValues, string]> = [
  [
    'docket',
    { state: 'california', court: 'cacdce', caseNumber: '2:1983cv04953', docketId: '670482' },
    'https://dockets.justia.com/docket/california/cacdce/2:1983cv04953/670482/feed',
  ],
  [
    'docket',
    { court: 'ca1', caseNumber: '16-1901' },
    'https://dockets.justia.com/docket/circuit-courts/ca1/16-1901/feed',
  ],
]

describe('justia', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(justia, [value, expected], false)
    })

    it('should return undefined for the feed of a search', () => {
      const value = 'https://dockets.justia.com/search?mode=rss&parties=Springfield'

      expect(justia.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a docket id that is no number', () => {
      const value = 'https://dockets.justia.com/docket/california/cacdce/2:1983cv04953/latest/feed'

      expect(justia.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(justia, [value, expected], false)
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(justia.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
