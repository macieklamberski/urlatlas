import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { aspitalia } from './aspitalia.js'

type AspitaliaKey = Parameters<typeof aspitalia.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://forum.aspitalia.com/forum/ws/rss.aspx?ThreadID=433611', { key: 'aspitalia:thread' }],
  ['https://forum.aspitalia.com/forum/ws/rss.aspx?ForumID=37', { key: 'aspitalia:forum' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://forum.aspitalia.com/forum/ws/rss.aspx?forumid=37', { key: 'aspitalia:forum' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://forum.aspitalia.com/forum/ws/rss.aspx?ForumID=37',
    'https://forum.aspitalia.com/forum/ws/rss.aspx?ForumID=37',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://forum.aspitalia.com/forum/ws/rss.aspx?forumid=37',
    'https://forum.aspitalia.com/forum/ws/rss.aspx?ForumID=37',
  ],
]

const feedBuildCases: Array<[AspitaliaKey, UrlValues, string]> = [
  [
    'thread',
    { threadId: '433611' },
    'https://forum.aspitalia.com/forum/ws/rss.aspx?ThreadID=433611',
  ],
  ['forum', { forumId: '37' }, 'https://forum.aspitalia.com/forum/ws/rss.aspx?ForumID=37'],
]

describe('aspitalia', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(aspitalia, [value, expected], false)
    })

    it('should return undefined for the empty feed of no board', () => {
      const value = 'https://forum.aspitalia.com/forum/ws/rss.aspx'

      expect(aspitalia.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(aspitalia, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(aspitalia, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(aspitalia, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(aspitalia.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
