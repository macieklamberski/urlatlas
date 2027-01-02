import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { govdelivery } from './govdelivery.js'

const pageCases: Array<PageCase> = [
  [
    'https://public.govdelivery.com/accounts/USFDIC/subscriber/new',
    'account',
    { account: 'USFDIC' },
  ],
  [
    'https://service.govdelivery.com/accounts/WIDNR/subscriber/new?topic_id=WIDNR_280',
    'topic',
    { host: 'service.govdelivery.com', account: 'WIDNR', topicNumber: '280' },
  ],
  [
    'https://public.govdelivery.com/accounts/WASEATTLE/subscriber/topics?qsp=WASEATTLE_8',
    'topic',
    { host: 'public.govdelivery.com', account: 'WASEATTLE', topicNumber: '8' },
  ],
  [
    'https://content.govdelivery.com/bulletins/gd/USDHSCBP-3db9e55',
    'account',
    { account: 'USDHSCBP', bulletinId: '3db9e55' },
  ],
  [
    'https://public.govdelivery.com/accounts/USFDIC/subscriber/new?topic_id=USFDIC_26',
    'topic',
    { account: 'USFDIC', topicNumber: '26' },
  ],
  [
    'https://public.govdelivery.com/accounts/USFDIC/subscriber/new?qsp=USFDIC_26',
    'topic',
    { host: 'public.govdelivery.com', account: 'USFDIC', topicNumber: '26' },
  ],
  [
    'https://public.govdelivery.com/accounts/USFDIC/subscriber/new?qsp=CODE_RED',
    'account',
    { account: 'USFDIC' },
  ],
  [
    'https://public.govdelivery.com/topics/USFDIC_26/feed.rss',
    'topic',
    { host: 'public.govdelivery.com', account: 'USFDIC', topicNumber: '26' },
  ],
  [
    'https://service.govdelivery.com/service/rss/item_updates.rss?code=USFDIC_26',
    'topic',
    { account: 'USFDIC', topicNumber: '26' },
  ],
  [
    'https://public.govdelivery.com/accounts/USFDIC/feed.rss',
    'account',
    { host: 'public.govdelivery.com', account: 'USFDIC' },
  ],
  [
    'https://content.govdelivery.com/accounts/USFDIC/bulletins/3c8f2a1',
    'account',
    { host: 'content.govdelivery.com', account: 'USFDIC' },
  ],
  [
    'https://content.govdelivery.com/accounts/USNAVYDMA/widgets/USNAVYDMA_WIDGET_1.rss',
    'account',
    { host: 'content.govdelivery.com', account: 'USNAVYDMA' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://public.govdelivery.com/accounts/USFDIC/subscriber/new/?topic_id=USFDIC_26',
    'topic',
    { account: 'USFDIC', topicNumber: '26' },
  ],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://public.govdelivery.com/topics/ohccc_173/feed.rss',
    'https://public.govdelivery.com/accounts/OHCCC/subscriber/new?topic_id=OHCCC_173',
  ],
  [
    'https://public.govdelivery.com/topics/OHCCC_173/feed.rss',
    'https://public.govdelivery.com/accounts/OHCCC/subscriber/new?topic_id=OHCCC_173',
  ],
  [
    'https://public.govdelivery.com/accounts/ortrimet/feed.rss',
    'https://public.govdelivery.com/accounts/ORTRIMET/subscriber/new',
  ],
  [
    'https://public.govdelivery.com/accounts/USFDIC/subscriber/new?qsp=USFDIC_26',
    'https://public.govdelivery.com/accounts/USFDIC/subscriber/new?topic_id=USFDIC_26',
  ],
  [
    'https://service.govdelivery.com/accounts/WIDNR/subscriber/new?topic_id=WIDNR_280',
    'https://public.govdelivery.com/accounts/WIDNR/subscriber/new?topic_id=WIDNR_280',
  ],
  [
    'https://public.govdelivery.com/accounts/WASEATTLE/subscriber/topics?qsp=WASEATTLE_8',
    'https://public.govdelivery.com/accounts/WASEATTLE/subscriber/new?topic_id=WASEATTLE_8',
  ],
  [
    'https://content.govdelivery.com/bulletins/gd/USDHSCBP-3db9e55',
    'https://public.govdelivery.com/accounts/USDHSCBP/subscriber/new',
  ],
  [
    'https://public.govdelivery.com/topics/USFDIC_26/feed.rss',
    'https://public.govdelivery.com/accounts/USFDIC/subscriber/new?topic_id=USFDIC_26',
  ],
  [
    'https://service.govdelivery.com/topics/USFDIC_26/feed.rss',
    'https://public.govdelivery.com/accounts/USFDIC/subscriber/new?topic_id=USFDIC_26',
  ],
  [
    'https://service.govdelivery.com/service/rss/item_updates.rss?code=USFDIC_26',
    'https://public.govdelivery.com/accounts/USFDIC/subscriber/new?topic_id=USFDIC_26',
  ],
  [
    'https://public.govdelivery.com/accounts/USFDIC/feed.rss',
    'https://public.govdelivery.com/accounts/USFDIC/subscriber/new',
  ],
  [
    'https://content.govdelivery.com/accounts/USFDIC/bulletins/3c8f2a1',
    'https://public.govdelivery.com/accounts/USFDIC/subscriber/new',
  ],
  [
    'https://content.govdelivery.com/accounts/USNAVYDMA/widgets/USNAVYDMA_WIDGET_1.rss',
    'https://public.govdelivery.com/accounts/USNAVYDMA/subscriber/new',
  ],
]

describe('govdelivery', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(govdelivery, [value, key, params], false)
  })

  it('should return undefined for the home page', () => {
    const value = 'https://public.govdelivery.com/'

    expect(govdelivery.readUrl(value)).toBeUndefined()
  })

  it('should build the page of a topic with its code in capitals', () => {
    const value = {
      account: 'ohccc',
      topicNumber: '173',
    }
    const expected =
      'https://public.govdelivery.com/accounts/OHCCC/subscriber/new?topic_id=OHCCC_173'

    expect(govdelivery.buildUrl('topic', value)).toBe(expected)
  })

  it('should build no page for a topic with no number', () => {
    const value = { account: 'ohccc' }

    expect(govdelivery.buildUrl('topic', value)).toBeUndefined()
  })

  it('should write no page for the home page', () => {
    const value = 'https://public.govdelivery.com/'

    expect(govdelivery.getMainUrl(value)).toBeUndefined()
  })

  it('should return undefined for a topic with no number', () => {
    const value = 'https://public.govdelivery.com/topics/CODE_RED/feed.rss'

    expect(govdelivery.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(govdelivery, [value, key, params], true)
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(govdelivery.getMainUrl(value)).toBe(expected)
  })
})
