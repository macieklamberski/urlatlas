import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { csdb } from './csdb.js'

type CsdbKey = Parameters<typeof csdb.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://csdb.dk/rss/groupreleases.php?id=1', { key: 'csdb:group-releases' }],
  ['https://csdb.dk/rss/latestforumposts.php?topicid=181158', { key: 'csdb:topic' }],
  ['https://csdb.dk/rss/latestforumposts.php', { key: 'csdb:forum-posts' }],
  ['https://csdb.dk/rss/latestreleases.php', { key: 'csdb:releases' }],
  ['https://csdb.dk/rss/latestadditions.php?type=release', { key: 'csdb:additions' }],
  ['https://csdb.dk/rss/latestcomments.php', { key: 'csdb:comments' }],
  ['https://csdb.dk/rss/scenenews.php', { key: 'csdb:scene-news' }],
  ['https://csdb.dk/rss/upcomingevents.php', { key: 'csdb:events' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.csdb.dk/rss/latestreleases.php', { key: 'csdb:releases' }],
]

const unclaimedUrls = [
  'https://csdb.dk/rss/index.php',
  'https://csdb.dk/rss/groupreleases.php',
  'https://csdb.dk/rss/latestadditions.php',
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://csdb.dk/rss/groupreleases.php?id=4629&',
    'https://csdb.dk/rss/groupreleases.php?id=4629',
  ],
]

const feedBuildCases: Array<[CsdbKey, UrlValues, string]> = [
  ['group-releases', { groupId: '1' }, 'https://csdb.dk/rss/groupreleases.php?id=1'],
  ['topic', { topicId: '181158' }, 'https://csdb.dk/rss/latestforumposts.php?topicid=181158'],
  ['forum-posts', {}, 'https://csdb.dk/rss/latestforumposts.php'],
  ['releases', {}, 'https://csdb.dk/rss/latestreleases.php'],
  ['additions', { type: 'scener' }, 'https://csdb.dk/rss/latestadditions.php?type=scener'],
  ['comments', {}, 'https://csdb.dk/rss/latestcomments.php'],
  ['scene-news', {}, 'https://csdb.dk/rss/scenenews.php'],
  ['events', {}, 'https://csdb.dk/rss/upcomingevents.php'],
]

describe('csdb', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(csdb, [value, expected], false)
    })

    it.each(unclaimedUrls)('should return undefined for %s', (value) => {
      expect(csdb.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(csdb, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(csdb, [value, expected], false)
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(csdb.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
