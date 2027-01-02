import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { virtualGlobetrotting } from './virtualGlobetrotting.js'

type VirtualGlobetrottingKey = Parameters<typeof virtualGlobetrotting.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  [
    'https://virtualglobetrotting.com/category/buildings/dining/rss.xml',
    { key: 'virtual-globetrotting:category' },
  ],
  [
    'https://virtualglobetrotting.com/countries/fr/rss.xml',
    { key: 'virtual-globetrotting:country' },
  ],
  ['https://virtualglobetrotting.com/states/tx/rss.xml', { key: 'virtual-globetrotting:state' }],
  ['https://virtualglobetrotting.com/rss.xml', { key: 'virtual-globetrotting:maps' }],
  ['https://virtualglobetrotting.com/rss/', { key: 'virtual-globetrotting:maps' }],
  [
    'https://virtualglobetrotting.com/rss_trending.xml',
    { key: 'virtual-globetrotting:trending-maps' },
  ],
  [
    'https://virtualglobetrotting.com/rss_inthenews.xml',
    { key: 'virtual-globetrotting:news-maps' },
  ],
  ['https://virtualglobetrotting.com/rss_gm.xml', { key: 'virtual-globetrotting:google-maps' }],
  [
    'https://virtualglobetrotting.com/rss_sv.xml',
    { key: 'virtual-globetrotting:street-view-maps' },
  ],
  ['https://virtualglobetrotting.com/rss_ve.xml', { key: 'virtual-globetrotting:bing-maps' }],
  ['https://virtualglobetrotting.com/rss_bev.xml', { key: 'virtual-globetrotting:birds-eye-maps' }],
  ['https://virtualglobetrotting.com/rss_comments.xml', { key: 'virtual-globetrotting:comments' }],
  ['https://virtualglobetrotting.com/rss_pics.xml', { key: 'virtual-globetrotting:pics' }],
  ['https://virtualglobetrotting.com/rss_stories.xml', { key: 'virtual-globetrotting:stories' }],
  ['https://virtualglobetrotting.com/rss_stories.php', { key: 'virtual-globetrotting:stories' }],
  ['https://virtualglobetrotting.com/forums.xml', { key: 'virtual-globetrotting:forum' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  [
    'https://virtualglobetrotting.com/countries/FR/rss.xml',
    { key: 'virtual-globetrotting:country' },
  ],
  ['https://virtualglobetrotting.com/rss', { key: 'virtual-globetrotting:maps' }],
  ['https://www.virtualglobetrotting.com/rss.xml', { key: 'virtual-globetrotting:maps' }],
]

const unclaimedUrls = [
  'https://virtualglobetrotting.com/blog.xml',
  'https://virtualglobetrotting.com/category/buildings/rss.xml',
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://virtualglobetrotting.com/rss/', 'https://virtualglobetrotting.com/rss.xml'],
  [
    'https://virtualglobetrotting.com/rss_stories.php',
    'https://virtualglobetrotting.com/rss_stories.xml',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://virtualglobetrotting.com/rss', 'https://virtualglobetrotting.com/rss.xml'],
  [
    'https://virtualglobetrotting.com/category/Buildings/Dining/rss.xml',
    'https://virtualglobetrotting.com/category/buildings/dining/rss.xml',
  ],
  [
    'https://virtualglobetrotting.com/countries/FR/rss.xml',
    'https://virtualglobetrotting.com/countries/fr/rss.xml',
  ],
  [
    'https://virtualglobetrotting.com/states/TX/rss.xml',
    'https://virtualglobetrotting.com/states/tx/rss.xml',
  ],
]

const feedBuildCases: Array<[VirtualGlobetrottingKey, UrlValues, string]> = [
  [
    'category',
    { section: 'buildings', category: 'dining' },
    'https://virtualglobetrotting.com/category/buildings/dining/rss.xml',
  ],
  ['country', { country: 'FR' }, 'https://virtualglobetrotting.com/countries/fr/rss.xml'],
  ['state', { state: 'TX' }, 'https://virtualglobetrotting.com/states/tx/rss.xml'],
  ['maps', {}, 'https://virtualglobetrotting.com/rss.xml'],
  ['forum', {}, 'https://virtualglobetrotting.com/forums.xml'],
]

describe('virtualGlobetrotting', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(virtualGlobetrotting, [value, expected], false)
    })

    it.each(unclaimedUrls)('should return undefined for %s', (value) => {
      expect(virtualGlobetrotting.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(virtualGlobetrotting, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(virtualGlobetrotting, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(virtualGlobetrotting, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(virtualGlobetrotting.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
