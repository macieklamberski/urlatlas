import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { talentsoft } from './talentsoft.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://alice.talent-soft.com/handlers/offerRss.ashx?LCID=1036', { key: 'talentsoft:offers' }],
  ['https://alice.talent-soft.com/handlers/offerRss.ashx?lcid=2057', { key: 'talentsoft:offers' }],
  ['http://alice.talent-soft.com/handlers/offerRss.ashx?LCID=1036', { key: 'talentsoft:offers' }],
  ['https://alice.profils.org/handlers/offerRss.ashx?LCID=1036', { key: 'talentsoft:offers' }],
  ['https://alice.talent-soft.com/handlers/offerRss.ashx', { key: 'talentsoft:offers' }],
  ['https://alice.talent-soft.com/offre-de-emploi/flux-rss.ashx', { key: 'talentsoft:offers' }],
  ['https://alice.talent-soft.com//handlers/offerRss.ashx?LCID=1036', { key: 'talentsoft:offers' }],
  [
    'https://alice.talent-soft.com/handlers/offerRss.ashx?LCID=1036&Rss_Profile=12',
    { key: 'talentsoft:offers' },
  ],
  [
    'https://alice.talent-soft.com///handlers/offerRss.ashx?LCID=1036&Rss_Profile=12',
    { key: 'talentsoft:offers' },
  ],
]

const leftAloneUrls = [
  'https://alice.talent-soft.com/handlers/offerRss.ashx?LCID=1036',
  'http://alice.talent-soft.com/handlers/offerRss.ashx?LCID=1036',
  'https://alice.talent-soft.com/handlers/offerRss.ashx',
  'https://alice.talent-soft.com/offre-de-emploi/flux-rss.ashx',
  'https://alice.talent-soft.com/accueil.aspx?LCID=1036',
  'https://example.com/handlers/offerRss.ashx?LCID=1036',
]

describe('talentsoft', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(talentsoft.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a career site page', () => {
      const value = 'https://alice.talent-soft.com/accueil.aspx?LCID=1036'

      expect(talentsoft.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another handler', () => {
      const value = 'https://alice.talent-soft.com/handlers/otherRss.ashx'

      expect(talentsoft.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below the offers feed', () => {
      const value = 'https://alice.talent-soft.com/handlers/offerRss.ashx/extra'

      expect(talentsoft.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://talent-soft.com/handlers/offerRss.ashx'

      expect(talentsoft.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value = 'https://www.talent-soft.com/handlers/offerRss.ashx'

      expect(talentsoft.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host of a tenant', () => {
      const value = 'https://www.alice.talent-soft.com/handlers/offerRss.ashx'

      expect(talentsoft.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://a.alice.talent-soft.com/handlers/offerRss.ashx'

      expect(talentsoft.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://example.com/handlers/offerRss.ashx?LCID=1036'

      expect(talentsoft.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the offers feed of the site a page is on, in a language', () => {
      const value = 'https://alice.talent-soft.com/accueil.aspx?LCID=1036'
      const params = { lcid: '1036' }
      const expected = 'https://alice.talent-soft.com/handlers/offerRss.ashx?LCID=1036'
      const pageFeeds = talentsoft.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('offers', params)).toBe(expected)
    })

    it('should build the offers feed without a language', () => {
      const value = 'https://alice.talent-soft.com/accueil.aspx'
      const expected = 'https://alice.talent-soft.com/handlers/offerRss.ashx'
      const pageFeeds = talentsoft.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('offers')).toBe(expected)
    })

    it('should keep the scheme of an http site on profils.org', () => {
      const value = 'http://alice.profils.org/'
      const params = { lcid: '1036' }
      const expected = 'http://alice.profils.org/handlers/offerRss.ashx?LCID=1036'
      const pageFeeds = talentsoft.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('offers', params)).toBe(expected)
    })

    it('should build the offers feed of a site on a custom domain', () => {
      const value = 'https://careers.example.com/accueil.aspx'
      const params = { lcid: '1036' }
      const expected = 'https://careers.example.com/handlers/offerRss.ashx?LCID=1036'
      const pageFeeds = talentsoft.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('offers', params)).toBe(expected)
    })

    it('should return undefined for the offers feed without a page', () => {
      const value = { lcid: '1036' }

      expect(talentsoft.feeds.getFeedUrl('offers', value)).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the offers feed in a language, without one and on the feed list path', () => {
      const value = 'https://alice.talent-soft.com/accueil.aspx?LCID=1036'
      const params = { lcid: '1036' }
      const expected: FeedEntry = {
        uri: [
          'https://alice.talent-soft.com/handlers/offerRss.ashx?LCID=1036',
          'https://alice.talent-soft.com/handlers/offerRss.ashx',
          'https://alice.talent-soft.com/offre-de-emploi/flux-rss.ashx',
        ],
        hint: { key: 'talentsoft:offers' },
      }
      const pageFeeds = talentsoft.feeds.forUrl(value)

      expect(pageFeeds?.getFeedSpellings('offers', params)).toEqual(expected)
    })

    it('should return the two spellings that name no language for a page without one', () => {
      const value = 'https://alice.talent-soft.com/accueil.aspx'
      const expected: FeedEntry = {
        uri: [
          'https://alice.talent-soft.com/handlers/offerRss.ashx',
          'https://alice.talent-soft.com/offre-de-emploi/flux-rss.ashx',
        ],
        hint: { key: 'talentsoft:offers' },
      }
      const pageFeeds = talentsoft.feeds.forUrl(value)

      expect(pageFeeds?.getFeedSpellings('offers')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(leftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [talentsoft])).toBeUndefined()
    })
  })
})
