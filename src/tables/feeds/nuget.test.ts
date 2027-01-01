import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { nuget } from './nuget.js'

type NugetKey = Parameters<typeof nuget.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.nuget.org/packages/newtonsoft.json/atom.xml', { key: 'nuget:package' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.nuget.org/packages/Newtonsoft.Json/atom.xml', { key: 'nuget:package' }],
  ['https://nuget.org/packages/newtonsoft.json/atom.xml', { key: 'nuget:package' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://www.nuget.org/packages/newtonsoft.json/atom.xml?prerel=false',
    'https://www.nuget.org/packages/newtonsoft.json/atom.xml?prerel=false',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://nuget.org/packages/newtonsoft.json/atom.xml',
    'https://www.nuget.org/packages/newtonsoft.json/atom.xml',
  ],
  [
    'https://www.nuget.org/packages/Newtonsoft.Json/atom.xml',
    'https://www.nuget.org/packages/newtonsoft.json/atom.xml',
  ],
]

const feedBuildCases: Array<[NugetKey, UrlValues, string]> = [
  [
    'package',
    { packageId: 'Newtonsoft.Json' },
    'https://www.nuget.org/packages/newtonsoft.json/atom.xml',
  ],
]

describe('nuget', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(nuget, [value, expected], false)
    })

    it('should return undefined for the feed path of one version', () => {
      const value = 'https://www.nuget.org/packages/newtonsoft.json/13.0.3/atom.xml'

      expect(nuget.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(nuget, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(nuget, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(nuget, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(nuget.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
