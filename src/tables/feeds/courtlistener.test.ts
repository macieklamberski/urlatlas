import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { courtlistener } from './courtlistener.js'

type CourtlistenerKey = Parameters<typeof courtlistener.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.courtlistener.com/docket/4214664/feed/', { key: 'courtlistener:docket' }],
  ['https://www.courtlistener.com/feed/court/scotus/', { key: 'courtlistener:opinions' }],
  ['https://www.courtlistener.com/podcast/court/scotus/', { key: 'courtlistener:podcast' }],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://courtlistener.com/docket/4214664/feed',
    'https://www.courtlistener.com/docket/4214664/feed/',
  ],
]

const feedLeftAloneUrls: Array<string> = [
  'https://www.courtlistener.com/docket/4214664/national-veterans-legal-services-program-v-united-states/',
  'https://www.courtlistener.com/feed/search/?q=patent',
]

const feedBuildCases: Array<[CourtlistenerKey, UrlValues, string]> = [
  ['docket', { docketId: '4214664' }, 'https://www.courtlistener.com/docket/4214664/feed/'],
  ['opinions', { court: 'scotus' }, 'https://www.courtlistener.com/feed/court/scotus/'],
  ['podcast', { court: 'scotus' }, 'https://www.courtlistener.com/podcast/court/scotus/'],
]

describe('courtlistener', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(courtlistener, [value, expected], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(courtlistener.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(courtlistener, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(courtlistener.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
