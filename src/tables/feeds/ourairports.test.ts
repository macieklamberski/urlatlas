import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { ourairports } from './ourairports.js'

type OurairportsKey = Parameters<typeof ourairports.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://ourairports.com/comments.rss', { key: 'ourairports:comments' }],
  ['https://ourairports.com/airports/CYEG/comments.rss', { key: 'ourairports:airport' }],
  ['https://ourairports.com/members/AlanM70/comments.rss', { key: 'ourairports:member' }],
  ['https://ourairports.com/countries/CA/AB/comments.rss', { key: 'ourairports:region' }],
  ['https://ourairports.com/problem-reports.rss', { key: 'ourairports:problem-reports' }],
  [
    'https://ourairports.com/countries/CA/AB/problem-reports.rss',
    { key: 'ourairports:region-problem-reports' },
  ],
  [
    'https://ourairports.com/countries/CA/problem-reports.rss',
    { key: 'ourairports:country-problem-reports' },
  ],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.ourairports.com/comments.rss', { key: 'ourairports:comments' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://ourairports.com/airports/CYEG/comments.rss',
    'https://ourairports.com/airports/CYEG/comments.rss',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.ourairports.com/comments.rss', 'https://ourairports.com/comments.rss'],
]

const feedBuildCases: Array<[OurairportsKey, UrlValues, string]> = [
  ['comments', {}, 'https://ourairports.com/comments.rss'],
  ['airport', { airport: 'CYEG' }, 'https://ourairports.com/airports/CYEG/comments.rss'],
  ['member', { member: 'AlanM70' }, 'https://ourairports.com/members/AlanM70/comments.rss'],
  [
    'region',
    { country: 'CA', region: 'AB' },
    'https://ourairports.com/countries/CA/AB/comments.rss',
  ],
  ['problem-reports', {}, 'https://ourairports.com/problem-reports.rss'],
  [
    'region-problem-reports',
    { country: 'CA', region: 'AB' },
    'https://ourairports.com/countries/CA/AB/problem-reports.rss',
  ],
  [
    'country-problem-reports',
    { country: 'CA' },
    'https://ourairports.com/countries/CA/problem-reports.rss',
  ],
]

describe('ourairports', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(ourairports, [value, expected], false)
    })

    it('should return undefined for the comments of a country, which are a page', () => {
      const value = 'https://ourairports.com/countries/CA/comments.rss'

      expect(ourairports.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the notices to pilots', () => {
      const value = 'https://ourairports.com/airports/CYEG/notams.rss'

      expect(ourairports.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(ourairports, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(ourairports, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(ourairports, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(ourairports.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
