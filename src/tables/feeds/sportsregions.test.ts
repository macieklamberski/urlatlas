import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase } from '../../platforms/cases.js'
import { expectFeedHint } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
import { sportsregions } from './sportsregions.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example-club.sportsregions.fr/rss/news', { key: 'sportsregions:news' }],
  ['http://example-club.sportsregions.fr/rss/news', { key: 'sportsregions:news' }],
  ['https://example-club.sportsregions.fr/rss/evenement', { key: 'sportsregions:events' }],
  ['http://example-club.sportsregions.fr/rss/evenement', { key: 'sportsregions:events' }],
  [
    'https://example-club.sportsregions.fr/rss/evenement?type_evenement_id=1',
    { key: 'sportsregions:events' },
  ],
  [
    'https://example-club.sportsregions.fr/rss/evenement?type_id=2&groupe_id=12345',
    { key: 'sportsregions:filtered-events' },
  ],
  [
    'https://example-club.sportsregions.fr/rss/evenement?type_id=2&groupe_id=12345',
    { key: 'sportsregions:filtered-events' },
  ],
  [
    'http://example-club.sportsregions.fr/rss/evenement?type_id=2',
    { key: 'sportsregions:filtered-events' },
  ],
  [
    'https://example-club.sportsregions.fr/rss/evenement?groupe_id=12345',
    { key: 'sportsregions:filtered-events' },
  ],
]

const feedLeftAloneUrls = ['https://example-club.sportsregions.fr/rss/evenement/']

describe('sportsregions', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(sportsregions, [value, expected], false)
    })

    it('should return undefined for a page of a club', () => {
      const value = 'https://example-club.sportsregions.fr/saison-2026-2027/actualites-du-club'

      expect(sportsregions.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the events page of a club', () => {
      const value = 'https://example-club.sportsregions.fr/evenements?type_id=2'

      expect(sportsregions.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the news path on the www host', () => {
      const value = 'https://www.sportsregions.fr/rss/news'

      expect(sportsregions.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the news path on the apex', () => {
      const value = 'https://sportsregions.fr/rss/news'

      expect(sportsregions.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the news path on a nested subdomain', () => {
      const value = 'https://example.club.sportsregions.fr/rss/news'

      expect(sportsregions.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the news feed of a custom domain', () => {
      const value = 'https://example.com/rss/news'

      expect(sportsregions.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a filtered events feed of a custom domain', () => {
      const value = 'https://example.com/rss/evenement?type_id=2'

      expect(sportsregions.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an events feed whose type id is not digits', () => {
      const value = 'https://example-club.sportsregions.fr/rss/evenement?type_id=match'

      expect(sportsregions.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an events feed whose group id is not digits', () => {
      const value = 'https://example-club.sportsregions.fr/rss/evenement?groupe_id=seniors'

      expect(sportsregions.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a type id in digits beside a group id that is not', () => {
      const value =
        'https://example-club.sportsregions.fr/rss/evenement?type_id=2&groupe_id=seniors'

      expect(sportsregions.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the news feed of a host', () => {
      const value = {
        scheme: 'https',
        host: 'example-club.sportsregions.fr',
      }
      const expected = 'https://example-club.sportsregions.fr/rss/news'

      expect(sportsregions.getFeedUrl('news', { values: value })).toBe(expected)
    })

    it('should build the events feed of a host', () => {
      const value = {
        scheme: 'https',
        host: 'example-club.sportsregions.fr',
      }
      const expected = 'https://example-club.sportsregions.fr/rss/evenement'

      expect(sportsregions.getFeedUrl('events', { values: value })).toBe(expected)
    })
  })

  describe('forSite', () => {
    it('should build the news feed on the host of a club page', () => {
      const value = 'https://example-club.sportsregions.fr/saison-2026-2027/actualites-du-club'
      const expected = 'https://example-club.sportsregions.fr/rss/news'
      const feedUrl = sportsregions.forSite(value)?.getFeedUrl('news')

      expect(feedUrl).toBe(expected)
    })

    it('should build the events feed on a custom domain', () => {
      const value = 'https://www.example.org/evenements'
      const expected = 'https://www.example.org/rss/evenement'
      const feedUrl = sportsregions.forSite(value)?.getFeedUrl('events')

      expect(feedUrl).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example-club.sportsregions.fr/'
      const expected = 'http://example-club.sportsregions.fr/rss/news'
      const feedUrl = sportsregions.forSite(value)?.getFeedUrl('news')

      expect(feedUrl).toBe(expected)
    })

    it('should build the events feed filtered by type and group', () => {
      const value = 'https://example.com/evenements?type_id=2&groupe_id=12345'
      const params = {
        typeId: '2',
        groupId: '12345',
      }
      const expected = 'https://example.com/rss/evenement?type_id=2&groupe_id=12345'
      const feedUrl = sportsregions
        .forSite(value)
        ?.getFeedUrl('filtered-events', { values: params })

      expect(feedUrl).toBe(expected)
    })

    it('should build the events feed filtered by type', () => {
      const value = 'https://example.com/evenements?type_id=2'
      const params = { typeId: '2' }
      const expected = 'https://example.com/rss/evenement?type_id=2'
      const feedUrl = sportsregions
        .forSite(value)
        ?.getFeedUrl('filtered-events', { values: params })

      expect(feedUrl).toBe(expected)
    })

    it('should build the events feed filtered by group', () => {
      const value = 'https://example.com/evenements?groupe_id=12345'
      const params = { groupId: '12345' }
      const expected = 'https://example.com/rss/evenement?groupe_id=12345'
      const feedUrl = sportsregions
        .forSite(value)
        ?.getFeedUrl('filtered-events', { values: params })

      expect(feedUrl).toBe(expected)
    })

    it('should return undefined for the events feed filtered by a type id that is not digits', () => {
      const value = 'https://example.com/evenements?type_id=match'
      const params = { typeId: 'match' }
      const feedUrl = sportsregions
        .forSite(value)
        ?.getFeedUrl('filtered-events', { values: params })

      expect(feedUrl).toBeUndefined()
    })

    it('should return undefined for the events feed filtered by a group id that is not digits', () => {
      const value = 'https://example.com/evenements?groupe_id=seniors'
      const params = { groupId: 'seniors' }
      const feedUrl = sportsregions
        .forSite(value)
        ?.getFeedUrl('filtered-events', { values: params })

      expect(feedUrl).toBeUndefined()
    })

    it('should return the filtered events feed with its hint', () => {
      const value = 'https://example.com/evenements?type_id=2'
      const params = { typeId: '2' }
      const expected: FeedEntry = {
        uri: 'https://example.com/rss/evenement?type_id=2',
        hint: { key: 'sportsregions:filtered-events' },
      }
      const feedEntry = sportsregions
        .forSite(value)
        ?.getFeedEntry('filtered-events', { values: params })

      expect(feedEntry).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(sportsregions.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should write the filters of an events feed in the order of the main URL', () => {
      const value = 'https://example-club.sportsregions.fr/rss/evenement?type_id=2&groupe_id=12345'
      const expected =
        'https://example-club.sportsregions.fr/rss/evenement?type_id=2&groupe_id=12345'

      expect(sportsregions.getMainFeedUrl(value)).toBe(expected)
    })

    it('should return undefined for an events feed whose group id is not digits', () => {
      const value =
        'https://example-club.sportsregions.fr/rss/evenement?type_id=2&groupe_id=seniors'

      expect(sportsregions.getMainFeedUrl(value)).toBeUndefined()
    })

    it("should keep the scheme of an http news feed on Sportsregions' domain", () => {
      const value = 'http://example-club.sportsregions.fr/rss/news'
      const expected = 'http://example-club.sportsregions.fr/rss/news'

      expect(sportsregions.getMainFeedUrl(value)).toBe(expected)
    })

    it('should return undefined for the news feed of a custom domain', () => {
      const value = 'https://example.com/rss/news'

      expect(sportsregions.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
