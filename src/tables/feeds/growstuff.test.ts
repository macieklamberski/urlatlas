import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { growstuff } from './growstuff.js'

type GrowstuffKey = Parameters<typeof growstuff.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.growstuff.org/members/Shiny.rss', { key: 'growstuff:member' }],
  ['https://www.growstuff.org/members/Shiny/posts.rss', { key: 'growstuff:member-posts' }],
  ['https://www.growstuff.org/members/Shiny/plantings.rss', { key: 'growstuff:member-plantings' }],
  ['https://www.growstuff.org/members/Shiny/harvests.rss', { key: 'growstuff:member-harvests' }],
  ['https://www.growstuff.org/members/Shiny/seeds.rss', { key: 'growstuff:member-seeds' }],
  ['https://www.growstuff.org/posts.rss', { key: 'growstuff:posts' }],
  ['https://www.growstuff.org/comments.rss', { key: 'growstuff:comments' }],
  ['https://www.growstuff.org/crops.rss', { key: 'growstuff:crops' }],
  ['https://www.growstuff.org/plantings.rss', { key: 'growstuff:plantings' }],
  ['https://www.growstuff.org/harvests.rss', { key: 'growstuff:harvests' }],
  ['https://www.growstuff.org/seeds.rss', { key: 'growstuff:seeds' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://www.growstuff.org/members/planivahq.rss?id=planivahq',
    'https://www.growstuff.org/members/planivahq.rss',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://growstuff.org/members/Shiny.rss', 'https://www.growstuff.org/members/Shiny.rss'],
]

const feedBuildCases: Array<[GrowstuffKey, UrlValues, string]> = [
  ['member', { member: 'Shiny' }, 'https://www.growstuff.org/members/Shiny.rss'],
  ['member-posts', { member: 'Shiny' }, 'https://www.growstuff.org/members/Shiny/posts.rss'],
  [
    'member-plantings',
    { member: 'Shiny' },
    'https://www.growstuff.org/members/Shiny/plantings.rss',
  ],
  ['member-harvests', { member: 'Shiny' }, 'https://www.growstuff.org/members/Shiny/harvests.rss'],
  ['member-seeds', { member: 'Shiny' }, 'https://www.growstuff.org/members/Shiny/seeds.rss'],
  ['posts', {}, 'https://www.growstuff.org/posts.rss'],
  ['comments', {}, 'https://www.growstuff.org/comments.rss'],
  ['crops', {}, 'https://www.growstuff.org/crops.rss'],
  ['plantings', {}, 'https://www.growstuff.org/plantings.rss'],
  ['harvests', {}, 'https://www.growstuff.org/harvests.rss'],
  ['seeds', {}, 'https://www.growstuff.org/seeds.rss'],
]

describe('growstuff', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(growstuff, [value, expected], false)
    })

    it('should return undefined for the page of a member', () => {
      const value = 'https://www.growstuff.org/members/Shiny'

      expect(growstuff.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(growstuff, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(growstuff, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(growstuff.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
