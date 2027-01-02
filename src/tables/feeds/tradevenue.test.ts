import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { tradevenue } from './tradevenue.js'

type TradevenueKey = Parameters<typeof tradevenue.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://tradevenue.se/@sparaklokt/rss', { key: 'tradevenue:user' }],
  ['https://tradevenue.se/user/sparaklokt/rss', { key: 'tradevenue:user' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://tradevenue.se/user/sparaklokt/rss', 'https://tradevenue.se/@sparaklokt/rss'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.tradevenue.se/@Sparaklokt/rss/', 'https://tradevenue.se/@sparaklokt/rss'],
]

const feedLeftAloneUrls: Array<string> = [
  'https://tradevenue.se/@sparaklokt',
  'https://tradevenue.se/user/Miljon%C3%A4r%20innan%2030/rss',
]

const feedBuildCases: Array<[TradevenueKey, UrlValues, string]> = [
  ['user', { user: 'sparaklokt' }, 'https://tradevenue.se/@sparaklokt/rss'],
]

describe('tradevenue', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(tradevenue, [value, expected], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(tradevenue.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(tradevenue, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(tradevenue, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(tradevenue.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
