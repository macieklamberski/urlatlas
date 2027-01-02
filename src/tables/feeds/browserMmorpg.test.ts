import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase } from '../../platforms/cases.js'
import { expectFeedHint } from '../../platforms/cases.js'
import { browserMmorpg } from './browserMmorpg.js'

type BrowserMmorpgKey = Parameters<typeof browserMmorpg.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://browsermmorpg.com/game-ashen-reach--2115/feed.xml', { key: 'browser-mmorpg:game' }],
  ['https://browsermmorpg.com/articles/feed.xml', { key: 'browser-mmorpg:articles' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.browsermmorpg.com/game-ashen-reach--2115/feed.xml', { key: 'browser-mmorpg:game' }],
]

const unclaimedUrls = [
  'https://browsermmorpg.com/game-archive-old-browser-games--0/feed.xml',
  'https://browsermmorpg.com/game-ashen-reach--2115',
]

const feedBuildCases: Array<[BrowserMmorpgKey, UrlValues, string]> = [
  [
    'game',
    { slug: 'ashen-reach', gameId: '2115' },
    'https://browsermmorpg.com/game-ashen-reach--2115/feed.xml',
  ],
  ['articles', {}, 'https://browsermmorpg.com/articles/feed.xml'],
]

describe('browserMmorpg', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(browserMmorpg, [value, expected], false)
    })

    it.each(unclaimedUrls)('should return undefined for %s', (value) => {
      expect(browserMmorpg.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(browserMmorpg, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(browserMmorpg.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
