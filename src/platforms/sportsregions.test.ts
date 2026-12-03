import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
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

const pageCases: Array<PageCase> = [
  [
    'https://example-club.sportsregions.fr/',
    'club',
    { scheme: 'https', club: 'example-club', domain: 'sportsregions.fr' },
  ],
  [
    'http://example-club.sportsregions.fr/saison-2026-2027/actualites-du-club/a-1',
    'club',
    { scheme: 'http', club: 'example-club', domain: 'sportsregions.fr' },
  ],
  ['https://sportsregions.fr/', 'portal', { scheme: 'https', host: 'sportsregions.fr' }],
  [
    'https://www.sportsregions.fr/signaler-un-contenu-inapproprie',
    'portal',
    { scheme: 'https', host: 'www.sportsregions.fr' },
  ],
  [
    'https://a.b.sportsregions.fr/evenements?type_id=1',
    'portal',
    { scheme: 'https', host: 'a.b.sportsregions.fr' },
  ],
]

const refusedPageValues: Array<string> = ['https://example.com/evenements?type_id=1', 'not-a-url']

// The events page of a club is read under the club's origin, on its own domain too.
const eventsPageCases: Array<PageCase> = [
  [
    'https://example-club.sportsregions.fr/evenements?type_id=1&groupe_id=12345',
    'filtered-events',
    { scheme: 'https', host: 'example-club.sportsregions.fr', typeId: '1', groupId: '12345' },
  ],
  [
    'https://example-club.sportsregions.fr/evenements?groupe_id=12345',
    'filtered-events',
    { scheme: 'https', host: 'example-club.sportsregions.fr', groupId: '12345' },
  ],
  [
    'http://example.com/evenements/?type_id=2',
    'filtered-events',
    { scheme: 'http', host: 'example.com', typeId: '2' },
  ],
  [
    'https://example.com/Evenements?type_id=abc&groupe_id=5',
    'filtered-events',
    { groupId: '5', scheme: 'https', host: 'example.com' },
  ],
]

const refusedEventsPageValues: Array<string> = [
  'https://example-club.sportsregions.fr/',
  'https://example-club.sportsregions.fr/evenements',
  'https://example-club.sportsregions.fr/evenements?type_evenement_id=1',
  'https://example-club.sportsregions.fr/evenements?type_id=abc',
  'https://example.com/club/evenements?type_id=1',
]

describe('sportsregions', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = sportsregions.feeds.readUrl(value)

      expect(sportsregions.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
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

      expect(sportsregions.feeds.getFeedUrl('news', { values: value })).toBe(expected)
    })

    it('should return undefined for the news feed without a host', () => {
      const value = {}

      expect(sportsregions.feeds.getFeedUrl('news', { values: value })).toBeUndefined()
    })

    it('should build the events feed of a host', () => {
      const value = {
        scheme: 'https',
        host: 'example-club.sportsregions.fr',
      }
      const expected = 'https://example-club.sportsregions.fr/rss/evenement'

      expect(sportsregions.feeds.getFeedUrl('events', { values: value })).toBe(expected)
    })
  })

  describe('forSite', () => {
    it('should build the news feed on the host of a club page', () => {
      const value = 'https://example-club.sportsregions.fr/saison-2026-2027/actualites-du-club'
      const expected = 'https://example-club.sportsregions.fr/rss/news'
      const feedUrl = sportsregions.feeds.forSite(value)?.getFeedUrl('news')

      expect(feedUrl).toBe(expected)
    })

    it('should build the events feed on a custom domain', () => {
      const value = 'https://www.example.org/evenements'
      const expected = 'https://www.example.org/rss/evenement'
      const feedUrl = sportsregions.feeds.forSite(value)?.getFeedUrl('events')

      expect(feedUrl).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example-club.sportsregions.fr/'
      const expected = 'http://example-club.sportsregions.fr/rss/news'
      const feedUrl = sportsregions.feeds.forSite(value)?.getFeedUrl('news')

      expect(feedUrl).toBe(expected)
    })

    it('should build the events feed filtered by type and group', () => {
      const value = 'https://example.com/evenements?type_id=2&groupe_id=12345'
      const params = {
        typeId: '2',
        groupId: '12345',
      }
      const expected = 'https://example.com/rss/evenement?type_id=2&groupe_id=12345'
      const feedUrl = sportsregions.feeds
        .forSite(value)
        ?.getFeedUrl('filtered-events', { values: params })

      expect(feedUrl).toBe(expected)
    })

    it('should build the events feed filtered by type', () => {
      const value = 'https://example.com/evenements?type_id=2'
      const params = { typeId: '2' }
      const expected = 'https://example.com/rss/evenement?type_id=2'
      const feedUrl = sportsregions.feeds
        .forSite(value)
        ?.getFeedUrl('filtered-events', { values: params })

      expect(feedUrl).toBe(expected)
    })

    it('should build the events feed filtered by group', () => {
      const value = 'https://example.com/evenements?groupe_id=12345'
      const params = { groupId: '12345' }
      const expected = 'https://example.com/rss/evenement?groupe_id=12345'
      const feedUrl = sportsregions.feeds
        .forSite(value)
        ?.getFeedUrl('filtered-events', { values: params })

      expect(feedUrl).toBe(expected)
    })

    it('should return undefined for the filtered events feed without a filter', () => {
      const value = 'https://example.com/evenements'
      const params = {}
      const feedUrl = sportsregions.feeds
        .forSite(value)
        ?.getFeedUrl('filtered-events', { values: params })

      expect(feedUrl).toBeUndefined()
    })

    it('should return undefined for the events feed filtered by a type id that is not digits', () => {
      const value = 'https://example.com/evenements?type_id=match'
      const params = { typeId: 'match' }
      const feedUrl = sportsregions.feeds
        .forSite(value)
        ?.getFeedUrl('filtered-events', { values: params })

      expect(feedUrl).toBeUndefined()
    })

    it('should return undefined for the events feed filtered by a group id that is not digits', () => {
      const value = 'https://example.com/evenements?groupe_id=seniors'
      const params = { groupId: 'seniors' }
      const feedUrl = sportsregions.feeds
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
      const feedEntry = sportsregions.feeds
        .forSite(value)
        ?.getFeedEntry('filtered-events', { values: params })

      expect(feedEntry).toEqual(expected)
    })

    it('should return undefined for a value that is no URL', () => {
      const value = 'not a url'

      expect(sportsregions.feeds.forSite(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [sportsregions])).toBeUndefined()
    })

    it('should write the filters of an events feed in the order of the main URL', () => {
      const value = 'https://example-club.sportsregions.fr/rss/evenement?type_id=2&groupe_id=12345'
      const expected =
        'https://example-club.sportsregions.fr/rss/evenement?type_id=2&groupe_id=12345'

      expect(getMainFeedUrl(value, [sportsregions])).toBe(expected)
    })

    it('should return undefined for an events feed whose group id is not digits', () => {
      const value =
        'https://example-club.sportsregions.fr/rss/evenement?type_id=2&groupe_id=seniors'

      expect(getMainFeedUrl(value, [sportsregions])).toBeUndefined()
    })

    it("should write an http news feed on Sportsregions' domain over https", () => {
      const value = 'http://example-club.sportsregions.fr/rss/news'
      const expected = 'https://example-club.sportsregions.fr/rss/news'

      expect(getMainFeedUrl(value, [sportsregions])).toBe(expected)
    })

    it('should keep an events feed already on its main URL', () => {
      const value = 'https://example-club.sportsregions.fr/rss/evenement'

      expect(getMainFeedUrl(value, [sportsregions])).toBe(value)
    })

    it('should return undefined for the news feed of a custom domain', () => {
      const value = 'https://example.com/rss/news'

      expect(getMainFeedUrl(value, [sportsregions])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = sportsregions.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(sportsregions.pages.readUrl(value)).toBeUndefined()
    })

    it.each(eventsPageCases)(
      'should read %s as the %s page under its origin',
      (value, key, params) => {
        const options = { base: [] }
        const exactRead = sportsregions.pages.readUrl(value)

        const page: UrlMatch<string, UrlRow> | undefined = sportsregions.pages.readUrl(
          value,
          options,
        )

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
        expect(exactRead?.isLenientMatch).not.toBe(true)
      },
    )

    it.each(refusedEventsPageValues)('should return undefined for %s under its origin', (value) => {
      const options = { base: [] }

      expect(sportsregions.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example-club.sportsregions.fr/Evenements?type_id=1&groupe_id=12345'
      const page = sportsregions.pages.readUrl(value)

      expect(page?.key).toBe('filtered-events')
      expect(page?.isLenientMatch).toBe(true)
    })
  })
})
