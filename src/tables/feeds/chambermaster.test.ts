import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase } from '../../platforms/cases.js'
import { expectFeedHint } from '../../platforms/cases.js'
import type { FeedEntry, FeedHint } from '../../types.js'
import { chambermaster } from './chambermaster.js'

type ChambermasterKey = Parameters<typeof chambermaster.getFeedUrl>[0]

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

describe('chambermaster', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(chambermaster, [value, expected], false)
    })

    it('should return the upcoming events hint for a lowercase feed segment', () => {
      const value = 'http://examplechamber.chambermaster.com/feed/rss/UpcomingEvents.rss'
      const expected: FeedHint = { key: 'chambermaster:upcoming-events' }

      expect(chambermaster.getFeedHint(value)).toEqual(expected)
    })

    it('should return the market items hint for a capitalized rss segment', () => {
      const value = 'http://examplechamber.chambermaster.com/Feed/Rss/NewMarketItems.rss'
      const expected: FeedHint = { key: 'chambermaster:new-market-items' }

      expect(chambermaster.getFeedHint(value)).toEqual(expected)
    })

    it('should return the upcoming events hint for a feed on memberzone.com over https', () => {
      const value = 'https://examplechamber.memberzone.com/Feed/rss/UpcomingEvents.rss'
      const expected: FeedHint = { key: 'chambermaster:upcoming-events' }

      expect(chambermaster.getFeedHint(value)).toEqual(expected)
    })

    it('should return the new products hint for a store feed over http', () => {
      const value = 'http://examplechamber.chambermaster.com/store/newproducts/rss'
      const expected: FeedHint = { key: 'chambermaster:new-products' }

      expect(chambermaster.getFeedHint(value)).toEqual(expected)
    })

    it('should return the upcoming events hint for a feed on a preview host', () => {
      const value = 'https://examplechamber.preview.gochambermaster.com/Feed/rss/UpcomingEvents.rss'
      const expected: FeedHint = { key: 'chambermaster:upcoming-events' }

      expect(chambermaster.getFeedHint(value)).toEqual(expected)
    })

    it('should return the new jobs hint for a feed on a preview host', () => {
      const value = 'https://examplechamber.preview.gochambermaster.com/Feed/rss/NewJobs.rss'
      const expected: FeedHint = { key: 'chambermaster:new-jobs' }

      expect(chambermaster.getFeedHint(value)).toEqual(expected)
    })

    it('should return the featured events hint for a host one label under gochambermaster.com', () => {
      const value = 'http://exampledev.gochambermaster.com/Feed/rss/FeaturedEvents.rss'
      const expected: FeedHint = { key: 'chambermaster:featured-events' }

      expect(chambermaster.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a page on a chamber subdomain', () => {
      const value = 'http://examplechamber.chambermaster.com/events'

      expect(chambermaster.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another feed name', () => {
      const value = 'http://examplechamber.chambermaster.com/Feed/rss/Other.rss'

      expect(chambermaster.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'http://chambermaster.com/Feed/rss/UpcomingEvents.rss'

      expect(chambermaster.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on www', () => {
      const value = 'http://www.memberzone.com/Feed/rss/UpcomingEvents.rss'

      expect(chambermaster.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested chamber subdomain', () => {
      const value = 'http://app.examplechamber.memberzone.com/Feed/rss/UpcomingEvents.rss'

      expect(chambermaster.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the preview apex', () => {
      const value = 'https://gochambermaster.com/Feed/rss/UpcomingEvents.rss'

      expect(chambermaster.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the preview www host', () => {
      const value = 'http://www.gochambermaster.com/Feed/rss/UpcomingEvents.rss'

      expect(chambermaster.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://business.example.com/Feed/rss/UpcomingEvents.rss'

      expect(chambermaster.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a store products feed on a custom domain', () => {
      const value = 'https://business.example.com/store/newproducts/rss'

      expect(chambermaster.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuiltCases)('should build the %s feed of a custom domain', (key, expected) => {
      const value = 'https://business.example.com/events/calendar'
      const pageFeeds = chambermaster.forSite(value)

      expect(pageFeeds?.getFeedUrl(key)).toBe(expected)
    })

    it('should keep the origin of a page on a preview host', () => {
      const value = 'https://examplechamber.preview.gochambermaster.com/jobs'
      const expected = 'https://examplechamber.preview.gochambermaster.com/Feed/rss/NewJobs.rss'
      const pageFeeds = chambermaster.forSite(value)

      expect(pageFeeds?.getFeedUrl('new-jobs')).toBe(expected)
    })

    it('should keep the scheme of an http page', () => {
      const value = 'http://members.example.com/jobs'
      const expected = 'http://members.example.com/Feed/rss/NewJobs.rss'
      const pageFeeds = chambermaster.forSite(value)

      expect(pageFeeds?.getFeedUrl('new-jobs')).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the new jobs feed with its hint', () => {
      const value = 'https://members.example.com/jobs'
      const expected: FeedEntry = {
        uri: 'https://members.example.com/Feed/rss/NewJobs.rss',
        hint: { key: 'chambermaster:new-jobs' },
      }
      const pageFeeds = chambermaster.forSite(value)

      expect(pageFeeds?.getFeedEntry('new-jobs')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should keep the scheme of an http feed on a chamber subdomain', () => {
      const value = 'http://examplechamber.chambermaster.com/Feed/rss/UpcomingEvents.rss'
      const expected = 'http://examplechamber.chambermaster.com/Feed/rss/UpcomingEvents.rss'

      expect(chambermaster.getMainFeedUrl(value)).toBe(expected)
    })

    it('should keep the scheme of an http feed on memberzone.com', () => {
      const value = 'http://examplechamber.memberzone.com/Feed/rss/NewMembers.rss'
      const expected = 'http://examplechamber.memberzone.com/Feed/rss/NewMembers.rss'

      expect(chambermaster.getMainFeedUrl(value)).toBe(expected)
    })

    it('should keep a feed on a preview host over http', () => {
      const value = 'http://examplechamber.preview.gochambermaster.com/Feed/rss/UpcomingEvents.rss'

      expect(chambermaster.getMainFeedUrl(value)).toBe(value)
    })

    it('should keep a feed on a preview host over https', () => {
      const value = 'https://examplechamber.preview.gochambermaster.com/Feed/rss/UpcomingEvents.rss'

      expect(chambermaster.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://business.example.com/Feed/rss/UpcomingEvents.rss'

      expect(chambermaster.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
