import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry, FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
import { chambermaster } from './chambermaster.js'

type ChambermasterKey = Parameters<typeof chambermaster.feeds.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  [
    'http://examplechamber.chambermaster.com/Feed/rss/UpcomingEvents.rss',
    { key: 'chambermaster:upcoming-events' },
  ],
  [
    'http://examplechamber.chambermaster.com/Feed/rss/NewEvents.rss',
    { key: 'chambermaster:new-events' },
  ],
  [
    'http://examplechamber.chambermaster.com/Feed/rss/FeaturedEvents.rss',
    { key: 'chambermaster:featured-events' },
  ],
  [
    'http://examplechamber.chambermaster.com/Feed/rss/NewMembers.rss',
    { key: 'chambermaster:new-members' },
  ],
  [
    'http://examplechamber.chambermaster.com/Feed/rss/FeaturedMembers.rss',
    { key: 'chambermaster:featured-members' },
  ],
  ['http://examplechamber.memberzone.com/Feed/rss/NewJobs.rss', { key: 'chambermaster:new-jobs' }],
  [
    'http://examplechamber.memberzone.com/Feed/rss/NewCoupons.rss',
    { key: 'chambermaster:new-coupons' },
  ],
  [
    'http://examplechamber.chambermaster.com/Feed/rss/NewMarketItems.rss',
    { key: 'chambermaster:new-market-items' },
  ],
  [
    'http://examplechamber.memberzone.com/Feed/rss/NewsReleases.rss',
    { key: 'chambermaster:news-releases' },
  ],
  [
    'http://examplechamber.memberzone.com/Feed/rss/NewM2MDeals.rss',
    { key: 'chambermaster:new-m2m-deals' },
  ],
  [
    'https://examplechamber.chambermaster.com/store/newproducts/rss',
    { key: 'chambermaster:new-products' },
  ],
]

const feedBuiltCases: Array<[ChambermasterKey, string]> = [
  ['upcoming-events', 'https://business.example.com/Feed/rss/UpcomingEvents.rss'],
  ['new-events', 'https://business.example.com/Feed/rss/NewEvents.rss'],
  ['featured-events', 'https://business.example.com/Feed/rss/FeaturedEvents.rss'],
  ['new-members', 'https://business.example.com/Feed/rss/NewMembers.rss'],
  ['featured-members', 'https://business.example.com/Feed/rss/FeaturedMembers.rss'],
  ['new-jobs', 'https://business.example.com/Feed/rss/NewJobs.rss'],
  ['new-coupons', 'https://business.example.com/Feed/rss/NewCoupons.rss'],
  ['new-market-items', 'https://business.example.com/Feed/rss/NewMarketItems.rss'],
  ['news-releases', 'https://business.example.com/Feed/rss/NewsReleases.rss'],
  ['new-m2m-deals', 'https://business.example.com/Feed/rss/NewM2MDeals.rss'],
  ['new-products', 'https://business.example.com/store/newproducts/rss'],
]

const pageCases: Array<PageCase> = [
  [
    'https://business.example.com/events',
    'events',
    { scheme: 'https', host: 'business.example.com' },
  ],
  [
    'https://business.example.com/list/searchalpha/a',
    'directory',
    { scheme: 'https', host: 'business.example.com' },
  ],
  ['https://members.example.com/jobs', 'jobs', { scheme: 'https', host: 'members.example.com' }],
  [
    'https://members.example.com/hotdeals',
    'hotDeals',
    { scheme: 'https', host: 'members.example.com' },
  ],
  [
    'https://members.example.com/marketspace',
    'marketSpace',
    { scheme: 'https', host: 'members.example.com' },
  ],
  [
    'https://business.example.com/marketplace/detail/165/a-listing',
    'marketSpace',
    { scheme: 'https', host: 'business.example.com' },
  ],
  [
    'https://members.example.com/news/details/new-logo',
    'news',
    { scheme: 'https', host: 'members.example.com' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://business.example.com/Events/Calendar',
    'events',
    { scheme: 'https', host: 'business.example.com' },
  ],
  [
    'https://www.example.com/MemberToMember/',
    'memberToMember',
    { scheme: 'https', host: 'www.example.com' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://examplechamber.memberzone.com/events',
  'https://examplechamber.chambermaster.com/jobs',
  'https://www.example.com/',
  'https://www.example.com/about',
  'not-a-url',
]

describe('chambermaster', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = chambermaster.feeds.readUrl(value)

      expect(chambermaster.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return the upcoming events hint for a lowercase feed segment', () => {
      const value = 'http://examplechamber.chambermaster.com/feed/rss/UpcomingEvents.rss'
      const expected: FeedHint = { key: 'chambermaster:upcoming-events' }

      expect(chambermaster.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the market items hint for a capitalized rss segment', () => {
      const value = 'http://examplechamber.chambermaster.com/Feed/Rss/NewMarketItems.rss'
      const expected: FeedHint = { key: 'chambermaster:new-market-items' }

      expect(chambermaster.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the upcoming events hint for a feed on memberzone.com over https', () => {
      const value = 'https://examplechamber.memberzone.com/Feed/rss/UpcomingEvents.rss'
      const expected: FeedHint = { key: 'chambermaster:upcoming-events' }

      expect(chambermaster.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the new products hint for a store feed over http', () => {
      const value = 'http://examplechamber.chambermaster.com/store/newproducts/rss'
      const expected: FeedHint = { key: 'chambermaster:new-products' }

      expect(chambermaster.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the upcoming events hint for a feed on a preview host', () => {
      const value = 'https://examplechamber.preview.gochambermaster.com/Feed/rss/UpcomingEvents.rss'
      const expected: FeedHint = { key: 'chambermaster:upcoming-events' }

      expect(chambermaster.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the new jobs hint for a feed on a preview host', () => {
      const value = 'https://examplechamber.preview.gochambermaster.com/Feed/rss/NewJobs.rss'
      const expected: FeedHint = { key: 'chambermaster:new-jobs' }

      expect(chambermaster.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the featured events hint for a host one label under gochambermaster.com', () => {
      const value = 'http://exampledev.gochambermaster.com/Feed/rss/FeaturedEvents.rss'
      const expected: FeedHint = { key: 'chambermaster:featured-events' }

      expect(chambermaster.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a page on a chamber subdomain', () => {
      const value = 'http://examplechamber.chambermaster.com/events'

      expect(chambermaster.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another feed name', () => {
      const value = 'http://examplechamber.chambermaster.com/Feed/rss/Other.rss'

      expect(chambermaster.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'http://chambermaster.com/Feed/rss/UpcomingEvents.rss'

      expect(chambermaster.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on www', () => {
      const value = 'http://www.memberzone.com/Feed/rss/UpcomingEvents.rss'

      expect(chambermaster.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested chamber subdomain', () => {
      const value = 'http://app.examplechamber.memberzone.com/Feed/rss/UpcomingEvents.rss'

      expect(chambermaster.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the preview apex', () => {
      const value = 'https://gochambermaster.com/Feed/rss/UpcomingEvents.rss'

      expect(chambermaster.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the preview www host', () => {
      const value = 'http://www.gochambermaster.com/Feed/rss/UpcomingEvents.rss'

      expect(chambermaster.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://business.example.com/Feed/rss/UpcomingEvents.rss'

      expect(chambermaster.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a store products feed on a custom domain', () => {
      const value = 'https://business.example.com/store/newproducts/rss'

      expect(chambermaster.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuiltCases)('should build the %s feed of a custom domain', (key, expected) => {
      const value = 'https://business.example.com/events/calendar'
      const pageFeeds = chambermaster.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl(key)).toBe(expected)
    })

    it('should keep the origin of a page on a preview host', () => {
      const value = 'https://examplechamber.preview.gochambermaster.com/jobs'
      const expected = 'https://examplechamber.preview.gochambermaster.com/Feed/rss/NewJobs.rss'
      const pageFeeds = chambermaster.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('new-jobs')).toBe(expected)
    })

    it('should keep the scheme of an http page', () => {
      const value = 'http://members.example.com/jobs'
      const expected = 'http://members.example.com/Feed/rss/NewJobs.rss'
      const pageFeeds = chambermaster.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('new-jobs')).toBe(expected)
    })

    it('should return undefined without the page of a chamber', () => {
      const value = 'new-jobs'

      expect(chambermaster.feeds.getFeedUrl(value)).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the new jobs feed with its hint', () => {
      const value = 'https://members.example.com/jobs'
      const expected: FeedEntry = {
        uri: 'https://members.example.com/Feed/rss/NewJobs.rss',
        hint: { key: 'chambermaster:new-jobs' },
      }
      const pageFeeds = chambermaster.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('new-jobs')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should write an http feed on a chamber subdomain over https', () => {
      const value = 'http://examplechamber.chambermaster.com/Feed/rss/UpcomingEvents.rss'
      const expected = 'https://examplechamber.chambermaster.com/Feed/rss/UpcomingEvents.rss'

      expect(getMainFeedUrl(value, [chambermaster])).toBe(expected)
    })

    it('should write an http feed on memberzone.com over https', () => {
      const value = 'http://examplechamber.memberzone.com/Feed/rss/NewMembers.rss'
      const expected = 'https://examplechamber.memberzone.com/Feed/rss/NewMembers.rss'

      expect(getMainFeedUrl(value, [chambermaster])).toBe(expected)
    })

    it('should keep a feed on a preview host over http', () => {
      const value = 'http://examplechamber.preview.gochambermaster.com/Feed/rss/UpcomingEvents.rss'

      expect(getMainFeedUrl(value, [chambermaster])).toBe(value)
    })

    it('should keep a feed on a preview host over https', () => {
      const value = 'https://examplechamber.preview.gochambermaster.com/Feed/rss/UpcomingEvents.rss'

      expect(getMainFeedUrl(value, [chambermaster])).toBe(value)
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://business.example.com/Feed/rss/UpcomingEvents.rss'

      expect(getMainFeedUrl(value, [chambermaster])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const options = { isAnyHost: true }
      const page: UrlMatch<string, UrlRow> | undefined = chambermaster.pages.readUrl(value, options)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      const options = { isAnyHost: true }

      expect(chambermaster.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://business.example.com/Events'
      const options = { isAnyHost: true }
      const page = chambermaster.pages.readUrl(value, options)

      expect(page?.key).toBe('events')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const options = { isAnyHost: true }
        const page: UrlMatch<string, UrlRow> | undefined = chambermaster.pages.readUrl(
          value,
          options,
        )

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
