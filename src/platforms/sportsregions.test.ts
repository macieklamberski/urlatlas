import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase } from './cases.js'
import { sportsregions } from './sportsregions.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example-club.sportsregions.fr/rss/news', { key: 'sportsregions:news' }],
  ['http://example-club.sportsregions.fr/rss/news', { key: 'sportsregions:news' }],
  ['https://example-club.sportsregions.fr/rss/evenement', { key: 'sportsregions:events' }],
  ['http://example-club.sportsregions.fr/rss/evenement', { key: 'sportsregions:events' }],
  ['https://example-club.sportsregions.fr/rss/evenement/', { key: 'sportsregions:events' }],
  [
    'https://example-club.sportsregions.fr/rss/evenement?type_evenement_id=1',
    { key: 'sportsregions:events' },
  ],
  [
    'https://example-club.sportsregions.fr/rss/evenement?groupe_id=12345&type_id=2',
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

describe('sportsregions', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expect(sportsregions.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a page of a club', () => {
      const value = 'https://example-club.sportsregions.fr/saison-2026-2027/actualites-du-club'

      expect(sportsregions.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the events page of a club', () => {
      const value = 'https://example-club.sportsregions.fr/evenements?type_id=2'

      expect(sportsregions.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the news path on the www host', () => {
      const value = 'https://www.sportsregions.fr/rss/news'

      expect(sportsregions.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the news path on the apex', () => {
      const value = 'https://sportsregions.fr/rss/news'

      expect(sportsregions.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the news path on a nested subdomain', () => {
      const value = 'https://example.club.sportsregions.fr/rss/news'

      expect(sportsregions.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the news feed of a custom domain', () => {
      const value = 'https://example.com/rss/news'

      expect(sportsregions.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a filtered events feed of a custom domain', () => {
      const value = 'https://example.com/rss/evenement?type_id=2'

      expect(sportsregions.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an events feed whose type id is not digits', () => {
      const value = 'https://example-club.sportsregions.fr/rss/evenement?type_id=match'

      expect(sportsregions.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an events feed whose group id is not digits', () => {
      const value = 'https://example-club.sportsregions.fr/rss/evenement?groupe_id=seniors'

      expect(sportsregions.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a type id in digits beside a group id that is not', () => {
      const value =
        'https://example-club.sportsregions.fr/rss/evenement?type_id=2&groupe_id=seniors'

      expect(sportsregions.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the news feed of a host', () => {
      const value = {
        scheme: 'https',
        host: 'example-club.sportsregions.fr',
      }
      const expected = 'https://example-club.sportsregions.fr/rss/news'

      expect(sportsregions.feeds.getFeedUrl('news', value)).toBe(expected)
    })

    it('should return undefined for the news feed without a host', () => {
      const value = {}

      expect(sportsregions.feeds.getFeedUrl('news', value)).toBeUndefined()
    })

    it('should build the events feed of a host', () => {
      const value = {
        scheme: 'https',
        host: 'example-club.sportsregions.fr',
      }
      const expected = 'https://example-club.sportsregions.fr/rss/evenement'

      expect(sportsregions.feeds.getFeedUrl('events', value)).toBe(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the news feed on the host of a club page', () => {
      const value = 'https://example-club.sportsregions.fr/saison-2026-2027/actualites-du-club'
      const expected = 'https://example-club.sportsregions.fr/rss/news'
      const feedUrl = sportsregions.feeds.forUrl(value)?.getFeedUrl('news')

      expect(feedUrl).toBe(expected)
    })

    it('should build the events feed on a custom domain', () => {
      const value = 'https://www.example.org/evenements'
      const expected = 'https://www.example.org/rss/evenement'
      const feedUrl = sportsregions.feeds.forUrl(value)?.getFeedUrl('events')

      expect(feedUrl).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example-club.sportsregions.fr/'
      const expected = 'http://example-club.sportsregions.fr/rss/news'
      const feedUrl = sportsregions.feeds.forUrl(value)?.getFeedUrl('news')

      expect(feedUrl).toBe(expected)
    })

    it('should build the events feed filtered by type and group', () => {
      const value = 'https://example.com/evenements?type_id=2&groupe_id=12345'
      const params = {
        typeId: '2',
        groupId: '12345',
      }
      const expected = 'https://example.com/rss/evenement?groupe_id=12345&type_id=2'
      const feedUrl = sportsregions.feeds.forUrl(value)?.getFeedUrl('filtered-events', params)

      expect(feedUrl).toBe(expected)
    })

    it('should build the events feed filtered by type', () => {
      const value = 'https://example.com/evenements?type_id=2'
      const params = { typeId: '2' }
      const expected = 'https://example.com/rss/evenement?type_id=2'
      const feedUrl = sportsregions.feeds.forUrl(value)?.getFeedUrl('filtered-events', params)

      expect(feedUrl).toBe(expected)
    })

    it('should build the events feed filtered by group', () => {
      const value = 'https://example.com/evenements?groupe_id=12345'
      const params = { groupId: '12345' }
      const expected = 'https://example.com/rss/evenement?groupe_id=12345'
      const feedUrl = sportsregions.feeds.forUrl(value)?.getFeedUrl('filtered-events', params)

      expect(feedUrl).toBe(expected)
    })

    it('should return undefined for the filtered events feed without a filter', () => {
      const value = 'https://example.com/evenements'
      const params = {}
      const feedUrl = sportsregions.feeds.forUrl(value)?.getFeedUrl('filtered-events', params)

      expect(feedUrl).toBeUndefined()
    })

    it('should return undefined for the events feed filtered by a type id that is not digits', () => {
      const value = 'https://example.com/evenements?type_id=match'
      const params = { typeId: 'match' }
      const feedUrl = sportsregions.feeds.forUrl(value)?.getFeedUrl('filtered-events', params)

      expect(feedUrl).toBeUndefined()
    })

    it('should return undefined for the events feed filtered by a group id that is not digits', () => {
      const value = 'https://example.com/evenements?groupe_id=seniors'
      const params = { groupId: 'seniors' }
      const feedUrl = sportsregions.feeds.forUrl(value)?.getFeedUrl('filtered-events', params)

      expect(feedUrl).toBeUndefined()
    })

    it('should return the filtered events feed with its hint', () => {
      const value = 'https://example.com/evenements?type_id=2'
      const params = { typeId: '2' }
      const expected: FeedEntry = {
        uri: 'https://example.com/rss/evenement?type_id=2',
        hint: { key: 'sportsregions:filtered-events' },
      }
      const feedEntry = sportsregions.feeds.forUrl(value)?.getFeedEntry('filtered-events', params)

      expect(feedEntry).toEqual(expected)
    })

    it('should return undefined for a value that is no URL', () => {
      const value = 'not a url'

      expect(sportsregions.feeds.forUrl(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should write the filters of an events feed in the order of the main URL', () => {
      const value = 'https://example-club.sportsregions.fr/rss/evenement?type_id=2&groupe_id=12345'
      const expected =
        'https://example-club.sportsregions.fr/rss/evenement?groupe_id=12345&type_id=2'

      expect(getMainFeedUrl(value, [sportsregions])).toBe(expected)
    })

    it('should return undefined for an events feed whose group id is not digits', () => {
      const value =
        'https://example-club.sportsregions.fr/rss/evenement?type_id=2&groupe_id=seniors'

      expect(getMainFeedUrl(value, [sportsregions])).toBeUndefined()
    })

    it('should return undefined for a news feed over http, which keeps its scheme', () => {
      const value = 'http://example-club.sportsregions.fr/rss/news'

      expect(getMainFeedUrl(value, [sportsregions])).toBeUndefined()
    })

    it('should return undefined for an events feed already on its main URL', () => {
      const value = 'https://example-club.sportsregions.fr/rss/evenement'

      expect(getMainFeedUrl(value, [sportsregions])).toBeUndefined()
    })

    it('should return undefined for the news feed of a custom domain', () => {
      const value = 'https://example.com/rss/news'

      expect(getMainFeedUrl(value, [sportsregions])).toBeUndefined()
    })
  })
})
