import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { obsidianCommunity } from './obsidianCommunity.js'

type ObsidianCommunityKey = Parameters<typeof obsidianCommunity.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://community.obsidian.md/plugins/feed.xml', { key: 'obsidian-community:plugins' }],
  ['https://community.obsidian.md/themes/feed.xml', { key: 'obsidian-community:themes' }],
  ['https://community.obsidian.md/plugins/homepage/feed.xml', { key: 'obsidian-community:plugin' }],
  ['https://community.obsidian.md/themes/minimal/feed.xml', { key: 'obsidian-community:theme' }],
  ['https://community.obsidian.md/users/akifyss/feed.xml', { key: 'obsidian-community:user' }],
  [
    'https://community.obsidian.md/categories/tasks/feed.xml',
    { key: 'obsidian-community:category' },
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://community.obsidian.md/plugins/homepage/feed.xml/',
    'https://community.obsidian.md/plugins/homepage/feed.xml',
  ],
]

const feedLeftAloneUrls: Array<string> = [
  'https://community.obsidian.md/plugins/homepage',
  'https://www.community.obsidian.md/plugins/feed.xml',
]

const feedBuildCases: Array<[ObsidianCommunityKey, UrlValues, string]> = [
  ['plugins', {}, 'https://community.obsidian.md/plugins/feed.xml'],
  ['themes', {}, 'https://community.obsidian.md/themes/feed.xml'],
  ['plugin', { plugin: 'homepage' }, 'https://community.obsidian.md/plugins/homepage/feed.xml'],
  ['theme', { theme: 'minimal' }, 'https://community.obsidian.md/themes/minimal/feed.xml'],
  ['user', { user: 'akifyss' }, 'https://community.obsidian.md/users/akifyss/feed.xml'],
  ['category', { category: 'tasks' }, 'https://community.obsidian.md/categories/tasks/feed.xml'],
]

describe('obsidianCommunity', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(obsidianCommunity, [value, expected], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(obsidianCommunity.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(obsidianCommunity, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(obsidianCommunity.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
