import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedFormat } from '../../types.js'
import { hypothesis } from './hypothesis.js'

type HypothesisKey = Parameters<typeof hypothesis.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://hypothes.is/stream.atom?user=jeremydean', { key: 'hypothesis:user', format: 'atom' }],
  [
    'https://hypothes.is/stream.atom?user=acct:jeremydean@hypothes.is',
    { key: 'hypothesis:user', format: 'atom' },
  ],
  ['https://hypothes.is/stream.rss?user=jeremydean', { key: 'hypothesis:user', format: 'rss' }],
  [
    'https://hypothes.is/stream.rss?user=acct:jeremydean@hypothes.is',
    { key: 'hypothesis:user', format: 'rss' },
  ],
  ['https://hypothes.is/stream.atom?tags=annotation', { key: 'hypothesis:tag', format: 'atom' }],
  [
    "https://hypothes.is/stream.atom?tags='social+annotation'",
    { key: 'hypothesis:tag', format: 'atom' },
  ],
  [
    'https://hypothes.is/stream.atom?tags="social+annotation"',
    { key: 'hypothesis:tag', format: 'atom' },
  ],
  ['https://hypothes.is/stream.atom?tag=annotation', { key: 'hypothesis:tag', format: 'atom' }],
  ['https://hypothes.is/stream.rss?tags=annotation', { key: 'hypothesis:tag', format: 'rss' }],
  [
    "https://hypothes.is/stream.rss?tags='social+annotation'",
    { key: 'hypothesis:tag', format: 'rss' },
  ],
  [
    'https://hypothes.is/stream.rss?tags="social+annotation"',
    { key: 'hypothesis:tag', format: 'rss' },
  ],
  ['https://hypothes.is/stream.rss?tag=annotation', { key: 'hypothesis:tag', format: 'rss' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  [
    'https://www.hypothes.is/stream.atom?user=jeremydean',
    { key: 'hypothesis:user', format: 'atom' },
  ],
]

const unclaimedUrls = [
  'https://hypothes.is/stream.atom',
  'https://hypothes.is/stream.rss?uri=https://example.com/article',
  'https://hypothes.is/stream.rss?wildcard_uri=https://example.com/*',
  'https://hypothes.is/stream.atom?group=wyvYNWpz',
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://hypothes.is/stream.atom?user=acct:jeremydean@hypothes.is',
    'https://hypothes.is/stream.atom?user=jeremydean',
  ],
  [
    'https://hypothes.is/stream.rss?user=acct:jeremydean@hypothes.is',
    'https://hypothes.is/stream.rss?user=jeremydean',
  ],
  [
    "https://hypothes.is/stream.atom?tags='annotation'",
    'https://hypothes.is/stream.atom?tags=annotation',
  ],
  [
    'https://hypothes.is/stream.atom?tags="annotation"',
    'https://hypothes.is/stream.atom?tags=annotation',
  ],
  [
    'https://hypothes.is/stream.atom?tag=annotation',
    'https://hypothes.is/stream.atom?tags=annotation',
  ],
  [
    "https://hypothes.is/stream.rss?tags='annotation'",
    'https://hypothes.is/stream.rss?tags=annotation',
  ],
  [
    'https://hypothes.is/stream.rss?tags="annotation"',
    'https://hypothes.is/stream.rss?tags=annotation',
  ],
  [
    'https://hypothes.is/stream.rss?tag=annotation',
    'https://hypothes.is/stream.rss?tags=annotation',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://hypothes.is/stream.atom?user=JeremyDean',
    'https://hypothes.is/stream.atom?user=jeremydean',
  ],
  [
    'https://hypothes.is/stream.atom?tags=Annotation',
    'https://hypothes.is/stream.atom?tags=annotation',
  ],
]

const feedBuildCases: Array<[HypothesisKey, UrlValues, string, FeedFormat]> = [
  ['user', { username: 'jeremydean' }, 'https://hypothes.is/stream.atom?user=jeremydean', 'atom'],
  ['user', { username: 'jeremydean' }, 'https://hypothes.is/stream.rss?user=jeremydean', 'rss'],
  [
    'tag',
    { tag: 'social annotation' },
    'https://hypothes.is/stream.atom?tags=social%20annotation',
    'atom',
  ],
  [
    'tag',
    { tag: 'social annotation' },
    'https://hypothes.is/stream.rss?tags=social%20annotation',
    'rss',
  ],
]

describe('hypothesis', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(hypothesis, [value, expected], false)
    })

    it.each(unclaimedUrls)('should return undefined for %s', (value) => {
      expect(hypothesis.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(hypothesis, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(hypothesis, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(hypothesis, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected, format) => {
      expect(hypothesis.getFeedUrl(key, { values: value, format })).toBe(expected)
    })
  })
})
