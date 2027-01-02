import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { govdelivery } from './govdelivery.js'

type GovdeliveryKey = Parameters<typeof govdelivery.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://public.govdelivery.com/topics/USFDIC_26/feed.rss', { key: 'govdelivery:topic' }],
  ['https://service.govdelivery.com/topics/USFDIC_26/feed.rss', { key: 'govdelivery:topic' }],
  [
    'https://service.govdelivery.com/service/rss/item_updates.rss?code=WAKCDOT_45',
    { key: 'govdelivery:topic' },
  ],
  ['https://public.govdelivery.com/accounts/USFDIC/feed.rss', { key: 'govdelivery:account' }],
  ['https://content.govdelivery.com/accounts/USFDIC/feed.rss', { key: 'govdelivery:account' }],
  ['https://service.govdelivery.com/accounts/USFDIC/feed.rss', { key: 'govdelivery:account' }],
  [
    'https://public.govdelivery.com/accounts/USNAVYDMA/widgets/USNAVYDMA_WIDGET_1.rss',
    { key: 'govdelivery:widget' },
  ],
  [
    'https://content.govdelivery.com/accounts/USNAVYDMA/widgets/USNAVYDMA_WIDGET_1.rss',
    { key: 'govdelivery:widget' },
  ],
  [
    'https://service.govdelivery.com/accounts/USNAVYDMA/widgets/USNAVYDMA_WIDGET_1.rss',
    { key: 'govdelivery:widget' },
  ],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://public.govdelivery.com/topics/ohccc_173/feed.rss',
    'https://public.govdelivery.com/topics/OHCCC_173/feed.rss',
  ],
  [
    'https://public.govdelivery.com/topics/OHCCC_173/feed.rss',
    'https://public.govdelivery.com/topics/OHCCC_173/feed.rss',
  ],
  [
    'https://public.govdelivery.com/accounts/ortrimet/feed.rss',
    'https://public.govdelivery.com/accounts/ORTRIMET/feed.rss',
  ],
  [
    'https://public.govdelivery.com/accounts/usnavydma/widgets/usnavydma_widget_1.rss',
    'https://public.govdelivery.com/accounts/USNAVYDMA/widgets/USNAVYDMA_WIDGET_1.rss',
  ],
  [
    'https://service.govdelivery.com/topics/USFDIC_26/feed.rss',
    'https://public.govdelivery.com/topics/USFDIC_26/feed.rss',
  ],
  [
    'https://service.govdelivery.com/service/rss/item_updates.rss?code=WAKCDOT_45',
    'https://public.govdelivery.com/topics/WAKCDOT_45/feed.rss',
  ],
  [
    'https://content.govdelivery.com/accounts/USFDIC/feed.rss',
    'https://public.govdelivery.com/accounts/USFDIC/feed.rss',
  ],
  [
    'https://content.govdelivery.com/accounts/USNAVYDMA/widgets/USNAVYDMA_WIDGET_1.rss',
    'https://public.govdelivery.com/accounts/USNAVYDMA/widgets/USNAVYDMA_WIDGET_1.rss',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://public.govdelivery.com/topics/USFDIC_26/feed.rss/?code=USFDIC_26',
    'https://public.govdelivery.com/topics/USFDIC_26/feed.rss',
  ],
]

const feedBuildCases: Array<[GovdeliveryKey, UrlValues, string]> = [
  [
    'topic',
    { account: 'USFDIC', topicNumber: '26' },
    'https://public.govdelivery.com/topics/USFDIC_26/feed.rss',
  ],
  [
    'topic',
    { account: 'usfdic', topicNumber: '26' },
    'https://public.govdelivery.com/topics/USFDIC_26/feed.rss',
  ],
  ['account', { account: 'USFDIC' }, 'https://public.govdelivery.com/accounts/USFDIC/feed.rss'],
  [
    'widget',
    { account: 'USNAVYDMA', widget: 'USNAVYDMA_WIDGET_1' },
    'https://public.govdelivery.com/accounts/USNAVYDMA/widgets/USNAVYDMA_WIDGET_1.rss',
  ],
]

describe('govdelivery', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(govdelivery, [value, expected], false)
    })

    it('should return undefined for a topic with no number', () => {
      const value = 'https://public.govdelivery.com/topics/CODE_RED/feed.rss'

      expect(govdelivery.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(govdelivery, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(govdelivery, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(govdelivery.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
