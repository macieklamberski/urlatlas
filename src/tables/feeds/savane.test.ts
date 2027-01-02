import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { savane } from './savane.js'

type SavaneKey = Parameters<typeof savane.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://savannah.gnu.org/news/atom.php?group=texinfo', { key: 'savane:news' }],
  ['https://savannah.gnu.org/news/atom.php?group_id=1548', { key: 'savane:news' }],
  ['https://savannah.nongnu.org/news/atom.php?group=avrdude', { key: 'savane:news' }],
  ['https://puszcza.gnu.org.ua/news/atom.php?group=direvent', { key: 'savane:news' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://savannah.gnu.org/news/atom.php?group=texinfo&limit=10',
    'https://savannah.gnu.org/news/atom.php?group=texinfo',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://savannah.nongnu.org/news/atom.php?group=LwIP',
    'https://savannah.nongnu.org/news/atom.php?group=lwip',
  ],
]

const feedBuildCases: Array<[SavaneKey, UrlValues, string]> = [
  [
    'news',
    { host: 'savannah.gnu.org', project: 'texinfo' },
    'https://savannah.gnu.org/news/atom.php?group=texinfo',
  ],
  [
    'news',
    { host: 'savannah.gnu.org', projectId: '1548' },
    'https://savannah.gnu.org/news/atom.php?group_id=1548',
  ],
]

describe('savane', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(savane, [value, expected], false)
    })

    it('should return undefined for the news page of a project', () => {
      const value = 'https://savannah.gnu.org/news/?group=texinfo'

      expect(savane.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed of no project', () => {
      const value = 'https://savannah.gnu.org/news/atom.php'

      expect(savane.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(savane, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(savane, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(savane.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
