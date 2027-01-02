import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { runalyze } from './runalyze.js'

type RunalyzeKey = Parameters<typeof runalyze.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://runalyze.com/athlete/albatros/feed', { key: 'runalyze:athlete' }],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://runalyze.com/athlete/Albatros/feed/', 'https://runalyze.com/athlete/albatros/feed'],
]

const feedLeftAloneUrls: Array<string> = [
  'https://runalyze.com/athlete/albatros',
  'https://runalyze.com/changelog/rss',
]

const feedBuildCases: Array<[RunalyzeKey, UrlValues, string]> = [
  ['athlete', { user: 'albatros' }, 'https://runalyze.com/athlete/albatros/feed'],
]

describe('runalyze', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(runalyze, [value, expected], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(runalyze.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(runalyze, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(runalyze.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
