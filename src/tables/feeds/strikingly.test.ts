import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { strikingly } from './strikingly.js'

type StrikinglyKey = Parameters<typeof strikingly.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://upgplus.mystrikingly.com/blog/feed.xml', { key: 'strikingly:blog' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://upgplus.mystrikingly.com/blog/feed.xml?page=2',
    'https://upgplus.mystrikingly.com/blog/feed.xml',
  ],
]

const feedBuildCases: Array<[StrikinglyKey, UrlValues, string]> = [
  ['blog', { host: 'upgplus.mystrikingly.com' }, 'https://upgplus.mystrikingly.com/blog/feed.xml'],
]

describe('strikingly', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(strikingly, [value, expected], false)
    })

    it('should return undefined for a blog post', () => {
      const value = 'https://upgplus.mystrikingly.com/blog/hello-world'

      expect(strikingly.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the apex', () => {
      const value = 'https://mystrikingly.com/blog/feed.xml'

      expect(strikingly.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(strikingly, [value, expected], false)
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(strikingly.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
