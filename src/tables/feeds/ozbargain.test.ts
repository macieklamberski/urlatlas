import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { ozbargain } from './ozbargain.js'

type OzbargainKey = Parameters<typeof ozbargain.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.ozbargain.com.au/feed', { key: 'ozbargain:front-page' }],
  ['https://www.ozbargain.com.au/deals/feed', { key: 'ozbargain:deals' }],
  ['https://www.ozbargain.com.au/deals/popular/feed', { key: 'ozbargain:popular-deals' }],
  ['https://www.ozbargain.com.au/freebies/feed', { key: 'ozbargain:freebies' }],
  ['https://www.ozbargain.com.au/deals/jetstar.com/feed', { key: 'ozbargain:store' }],
  [
    'https://www.ozbargain.com.au/deals/amazon.com.au/A324363ZPJ926W/feed',
    { key: 'ozbargain:seller' },
  ],
  ['https://www.ozbargain.com.au/competition/feed', { key: 'ozbargain:competitions' }],
  ['https://www.ozbargain.com.au/competition/draw/feed', { key: 'ozbargain:competition-group' }],
  ['https://www.ozbargain.com.au/tag/lego/feed', { key: 'ozbargain:tag' }],
  ['https://www.ozbargain.com.au/brand/apple/feed', { key: 'ozbargain:brand' }],
  ['https://www.ozbargain.com.au/product/xiaomi-redmi-note-9s/feed', { key: 'ozbargain:product' }],
  ['https://www.ozbargain.com.au/cat/travel/feed', { key: 'ozbargain:category' }],
  ['https://www.ozbargain.com.au/location/vietnam/feed', { key: 'ozbargain:location' }],
  ['https://www.cheapies.nz/tag/lego/feed', { key: 'ozbargain:tag' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://cheapies.nz/tag/lego/feed', { key: 'ozbargain:tag' }],
  ['https://www.ozbargain.com.au/feed/', { key: 'ozbargain:front-page' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.cheapies.nz/tag/lego/feed?page=2', 'https://www.cheapies.nz/tag/lego/feed'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://ozbargain.com.au/deals/feed', 'http://www.ozbargain.com.au/deals/feed'],
  ['https://cheapies.nz/deals/jetstar.com/feed/', 'https://www.cheapies.nz/deals/jetstar.com/feed'],
]

const feedBuildCases: Array<[OzbargainKey, UrlValues, string]> = [
  ['front-page', {}, 'https://www.ozbargain.com.au/feed'],
  ['deals', {}, 'https://www.ozbargain.com.au/deals/feed'],
  ['popular-deals', {}, 'https://www.ozbargain.com.au/deals/popular/feed'],
  ['freebies', {}, 'https://www.ozbargain.com.au/freebies/feed'],
  ['store', { store: 'jetstar.com' }, 'https://www.ozbargain.com.au/deals/jetstar.com/feed'],
  [
    'seller',
    { store: 'amazon.com.au', seller: 'A324363ZPJ926W' },
    'https://www.ozbargain.com.au/deals/amazon.com.au/A324363ZPJ926W/feed',
  ],
  ['competitions', {}, 'https://www.ozbargain.com.au/competition/feed'],
  ['competition-group', { group: 'draw' }, 'https://www.ozbargain.com.au/competition/draw/feed'],
  ['tag', { tag: 'lego' }, 'https://www.ozbargain.com.au/tag/lego/feed'],
  ['brand', { brand: 'apple' }, 'https://www.ozbargain.com.au/brand/apple/feed'],
  [
    'product',
    { product: 'xiaomi-redmi-note-9s' },
    'https://www.ozbargain.com.au/product/xiaomi-redmi-note-9s/feed',
  ],
  ['category', { category: 'travel' }, 'https://www.ozbargain.com.au/cat/travel/feed'],
  ['location', { location: 'vietnam' }, 'https://www.ozbargain.com.au/location/vietnam/feed'],
  ['tag', { host: 'www.cheapies.nz', tag: 'lego' }, 'https://www.cheapies.nz/tag/lego/feed'],
  ['deals', { host: 'cheapies.nz' }, 'https://www.cheapies.nz/deals/feed'],
]

describe('ozbargain', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(ozbargain, [value, expected], false)
    })

    it('should return undefined for the page of a tag', () => {
      const value = 'https://www.ozbargain.com.au/tag/lego'

      expect(ozbargain.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(ozbargain, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(ozbargain, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(ozbargain, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(ozbargain.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
