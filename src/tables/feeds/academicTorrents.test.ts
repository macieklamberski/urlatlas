import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { academicTorrents } from './academicTorrents.js'

type AcademicTorrentsKey = Parameters<typeof academicTorrents.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://academictorrents.com/collection/arxiv.xml', { key: 'academic-torrents:collection' }],
  ['https://academictorrents.com/rss.xml', { key: 'academic-torrents:torrents' }],
  ['https://academictorrents.com/database.xml', { key: 'academic-torrents:all-torrents' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://academictorrents.com/collection/ARXIV.xml', { key: 'academic-torrents:collection' }],
  ['https://www.academictorrents.com/rss.xml', { key: 'academic-torrents:torrents' }],
]

const unclaimedUrls = [
  'https://academictorrents.com/collection/arxiv',
  'https://academictorrents.com/collection/arxiv.csv',
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://academictorrents.com/collection/ARXIV.xml',
    'https://academictorrents.com/collection/arxiv.xml',
  ],
]

const feedBuildCases: Array<[AcademicTorrentsKey, UrlValues, string]> = [
  ['collection', { collection: 'arxiv' }, 'https://academictorrents.com/collection/arxiv.xml'],
  ['torrents', {}, 'https://academictorrents.com/rss.xml'],
  ['all-torrents', {}, 'https://academictorrents.com/database.xml'],
]

describe('academicTorrents', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(academicTorrents, [value, expected], false)
    })

    it.each(unclaimedUrls)('should return undefined for %s', (value) => {
      expect(academicTorrents.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(academicTorrents, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(academicTorrents, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(academicTorrents.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
