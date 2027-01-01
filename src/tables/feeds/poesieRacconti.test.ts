import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { poesieRacconti } from './poesieRacconti.js'

type PoesieRaccontiKey = Parameters<typeof poesieRacconti.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.poesieracconti.it/rss/vincenzo63.xml', { key: 'poesieracconti:author' }],
  ['https://www.poesieracconti.it/rss/-manu.xml', { key: 'poesieracconti:author' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.poesieracconti.it/rss/Vincenzo63.xml', { key: 'poesieracconti:author' }],
  ['https://poesieracconti.it/rss/vincenzo63.xml', { key: 'poesieracconti:author' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://www.poesieracconti.it/rss/vincenzo63.xml?ref=app',
    'https://www.poesieracconti.it/rss/vincenzo63.xml',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://www.poesieracconti.it/rss/Vincenzo63.xml',
    'https://www.poesieracconti.it/rss/vincenzo63.xml',
  ],
  [
    'http://poesieracconti.it/rss/vincenzo63.xml',
    'http://www.poesieracconti.it/rss/vincenzo63.xml',
  ],
]

const feedBuildCases: Array<[PoesieRaccontiKey, UrlValues, string]> = [
  ['author', { author: 'vincenzo63' }, 'https://www.poesieracconti.it/rss/vincenzo63.xml'],
  ['author', { author: 'Vincenzo63' }, 'https://www.poesieracconti.it/rss/vincenzo63.xml'],
]

describe('poesieracconti', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(poesieRacconti, [value, expected], false)
    })

    it('should return undefined for the page of an author', () => {
      const value = 'https://www.poesieracconti.it/community/utenti/Vincenzo63'

      expect(poesieRacconti.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(poesieRacconti, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(poesieRacconti, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(poesieRacconti, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(poesieRacconti.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
