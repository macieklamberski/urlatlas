import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { podplayStudio } from './podplayStudio.js'

type PodplayStudioKey = Parameters<typeof podplayStudio.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://rss.podplaystudio.com/999.xml', { key: 'podplay-studio:podcast' }],
  ['http://rss.podplaystudio.com/999.xml', { key: 'podplay-studio:podcast' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://rss.podplaystudio.com/999.xml?ref=app', 'https://rss.podplaystudio.com/999.xml'],
]

const feedBuildCases: Array<[PodplayStudioKey, UrlValues, string]> = [
  ['podcast', { podcastId: '999' }, 'https://rss.podplaystudio.com/999.xml'],
]

describe('podplay-studio', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(podplayStudio, [value, expected], false)
    })

    it('should return undefined for the address without its ending', () => {
      const value = 'https://rss.podplaystudio.com/999'

      expect(podplayStudio.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a file that is no podcast', () => {
      const value = 'https://rss.podplaystudio.com/sitemap.xml'

      expect(podplayStudio.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(podplayStudio, [value, expected], false)
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(podplayStudio.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
