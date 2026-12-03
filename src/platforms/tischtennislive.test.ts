import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { tischtennislive } from './tischtennislive.js'

const feedClaimCases: Array<FeedClaimCase> = [
  [
    'https://musterkreis.tischtennislive.de/Export/Tischtennis/RSS.aspx?Typ=Gruppe&ID=1234&Next=0',
    { key: 'tischtennislive:group-results' },
  ],
  [
    'https://musterkreis.tischtennislive.de/Export/Tischtennis/RSS.aspx?Typ=Gruppe&ID=1234&Next=1',
    { key: 'tischtennislive:group-fixtures' },
  ],
  [
    'https://musterkreis.tischtennislive.de/Export/Tischtennis/RSS.aspx?Typ=Wett&ID=56789&Next=0',
    { key: 'tischtennislive:league-results' },
  ],
  [
    'https://musterkreis.tischtennislive.de/Export/Tischtennis/RSS.aspx?Typ=Wett&ID=56789&Next=1',
    { key: 'tischtennislive:league-fixtures' },
  ],
  [
    'https://musterkreis.tischtennislive.de/Export/Tischtennis/RSS.aspx?Typ=Wett&ID=56789&Next=0',
    { key: 'tischtennislive:league-results' },
  ],
  [
    'https://musterkreis.tischtennislive.de/Export/Tischtennis/RSS.aspx?Typ=Gruppe&ID=1234&Next=1',
    { key: 'tischtennislive:group-fixtures' },
  ],
  [
    'http://musterkreis.tischtennislive.de/Export/Tischtennis/RSS.aspx?ID=56789&Next=1&Typ=Wett',
    { key: 'tischtennislive:league-fixtures' },
  ],
  ['https://musterkreis.tischtennislive.de/Export/RSS.aspx', { key: 'tischtennislive:news' }],
  ['http://musterkreis.tischtennislive.de/Export/RSS.aspx', { key: 'tischtennislive:news' }],
  [
    'https://musterkreis.tischtennislive.de/Export/RSS_Termine.aspx',
    { key: 'tischtennislive:dates' },
  ],
  [
    'https://musterkreis.tischtennislive.de/Export/RSS_Dokumente.aspx',
    { key: 'tischtennislive:documents' },
  ],
  [
    'https://musterkreis.tischtennislive.de/Export/Tischtennis/RSS_Turniere.aspx',
    { key: 'tischtennislive:tournaments' },
  ],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://musterkreis.tischtennislive.de/Export/Tischtennis/RSS.aspx?Typ=Gruppe&ID=1234&Next=0',
    'https://musterkreis.tischtennislive.de/Export/Tischtennis/RSS.aspx?Typ=Gruppe&ID=1234&Next=0',
  ],
  [
    'https://musterkreis.tischtennislive.de/Export/Tischtennis/RSS.aspx?Typ=Wett&ID=56789&Next=1',
    'https://musterkreis.tischtennislive.de/Export/Tischtennis/RSS.aspx?Typ=Wett&ID=56789&Next=1',
  ],
]

const pageCases: Array<PageCase> = [
  [
    'https://musterkreis.tischtennislive.de/',
    'association',
    { host: 'musterkreis.tischtennislive.de', scheme: 'https' },
  ],
  [
    'https://musterkreis.tischtennislive.de/?L1=Ergebnisse&L2=TTStaffeln&L2P=56789',
    'association',
    { host: 'musterkreis.tischtennislive.de', scheme: 'https' },
  ],
  [
    'https://musterkreis.tischtennislive.de/?L1=Ergebnisse&L2=TTStaffeln&L3=SpielUebersicht&Gruppe=1234',
    'association',
    { host: 'musterkreis.tischtennislive.de', scheme: 'https' },
  ],
  [
    'https://musterkreis.tischtennislive.de/?L1=Ergebnisse&L2=TTStaffeln&L3=SpielUebersicht&Gruppe=9999',
    'association',
    { host: 'musterkreis.tischtennislive.de', scheme: 'https' },
  ],
  [
    'http://musterkreis.tischtennislive.de/?L1=Ergebnisse&L2=TTStaffeln&L2P=56789',
    'association',
    { host: 'musterkreis.tischtennislive.de', scheme: 'http' },
  ],
  [
    'https://musterkreis.tischtennislive.de/Export/Tischtennis/RSS.aspx?Typ=Gruppe&ID=1234&Next=0',
    'group',
    { host: 'musterkreis.tischtennislive.de', group: '1234', scheme: 'https' },
  ],
  [
    'http://musterkreis.tischtennislive.de/Export/Tischtennis/RSS.aspx?ID=56789&Next=1&Typ=Wett',
    'league',
    { host: 'musterkreis.tischtennislive.de', league: '56789', scheme: 'http' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.musterkreis.tischtennislive.de/',
  'https://www.tischtennislive.de/',
  'https://tischtennislive.de/',
  'https://example.com/',
  'not-a-url',
]

describe('tischtennislive', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = tischtennislive.feeds.readUrl(value)

      expect(tischtennislive.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for an association page', () => {
      const value = 'https://musterkreis.tischtennislive.de/?L1=Ergebnisse&L2=TTStaffeln&L2P=56789'

      expect(tischtennislive.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a results feed of an unknown type', () => {
      const value =
        'https://musterkreis.tischtennislive.de/Export/Tischtennis/RSS.aspx?Typ=Verein&ID=56789&Next=0'

      expect(tischtennislive.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a results feed without a period', () => {
      const value =
        'https://musterkreis.tischtennislive.de/Export/Tischtennis/RSS.aspx?Typ=Wett&ID=56789'

      expect(tischtennislive.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a results feed of a period no row names', () => {
      const value =
        'https://musterkreis.tischtennislive.de/Export/Tischtennis/RSS.aspx?Typ=Wett&ID=56789&Next=2'

      expect(tischtennislive.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a results feed without an id', () => {
      const value =
        'https://musterkreis.tischtennislive.de/Export/Tischtennis/RSS.aspx?Typ=Wett&Next=0'

      expect(tischtennislive.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the results feed path without a query', () => {
      const value = 'https://musterkreis.tischtennislive.de/Export/Tischtennis/RSS.aspx'

      expect(tischtennislive.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an export file no row names', () => {
      const value = 'https://musterkreis.tischtennislive.de/Export/RSS_Other.aspx'

      expect(tischtennislive.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a news feed on the apex domain', () => {
      const value = 'https://tischtennislive.de/Export/RSS.aspx'

      expect(tischtennislive.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a news feed on the www product host', () => {
      const value = 'https://www.tischtennislive.de/Export/RSS.aspx'

      expect(tischtennislive.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a news feed on a dotted subdomain', () => {
      const value = 'https://alpha.musterkreis.tischtennislive.de/Export/RSS.aspx'

      expect(tischtennislive.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a news feed on another host', () => {
      const value = 'https://example.com/Export/RSS.aspx'

      expect(tischtennislive.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a word in place of the group id', () => {
      const value =
        'https://musterkreis.tischtennislive.de/Export/Tischtennis/RSS.aspx?Typ=Gruppe&ID=herren&Next=0'

      expect(tischtennislive.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a word in place of the league id', () => {
      const value =
        'https://musterkreis.tischtennislive.de/Export/Tischtennis/RSS.aspx?Typ=Wett&ID=herren&Next=1'

      expect(tischtennislive.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a group results feed with its query names in lowercase', () => {
      const value =
        'https://musterkreis.tischtennislive.de/Export/Tischtennis/RSS.aspx?typ=Gruppe&id=1234&next=0'

      expect(tischtennislive.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the results feed of a group', () => {
      const value = {
        scheme: 'https',
        host: 'musterkreis.tischtennislive.de',
        group: '1234',
      }
      const expected =
        'https://musterkreis.tischtennislive.de/Export/Tischtennis/RSS.aspx?Typ=Gruppe&ID=1234&Next=0'

      expect(tischtennislive.feeds.getFeedUrl('group-results', { values: value })).toBe(expected)
    })

    it('should build the fixtures feed of a group', () => {
      const value = {
        scheme: 'https',
        host: 'musterkreis.tischtennislive.de',
        group: '1234',
      }
      const expected =
        'https://musterkreis.tischtennislive.de/Export/Tischtennis/RSS.aspx?Typ=Gruppe&ID=1234&Next=1'

      expect(tischtennislive.feeds.getFeedUrl('group-fixtures', { values: value })).toBe(expected)
    })

    it('should return undefined for the group results feed without a group', () => {
      const value = {
        scheme: 'https',
        host: 'musterkreis.tischtennislive.de',
      }

      expect(tischtennislive.feeds.getFeedUrl('group-results', { values: value })).toBeUndefined()
    })

    it('should return undefined for a word in place of the group id', () => {
      const value = {
        scheme: 'https',
        host: 'musterkreis.tischtennislive.de',
        group: 'herren',
      }

      expect(tischtennislive.feeds.getFeedUrl('group-results', { values: value })).toBeUndefined()
    })

    it('should return undefined for a word in place of the league id', () => {
      const value = {
        scheme: 'https',
        host: 'musterkreis.tischtennislive.de',
        league: 'herren',
      }

      expect(tischtennislive.feeds.getFeedUrl('league-fixtures', { values: value })).toBeUndefined()
    })

    it('should build the results feed of a league', () => {
      const value = {
        scheme: 'https',
        host: 'musterkreis.tischtennislive.de',
        league: '56789',
      }
      const expected =
        'https://musterkreis.tischtennislive.de/Export/Tischtennis/RSS.aspx?Typ=Wett&ID=56789&Next=0'

      expect(tischtennislive.feeds.getFeedUrl('league-results', { values: value })).toBe(expected)
    })

    it('should build the fixtures feed of a league', () => {
      const value = {
        scheme: 'https',
        host: 'musterkreis.tischtennislive.de',
        league: '56789',
      }
      const expected =
        'https://musterkreis.tischtennislive.de/Export/Tischtennis/RSS.aspx?Typ=Wett&ID=56789&Next=1'

      expect(tischtennislive.feeds.getFeedUrl('league-fixtures', { values: value })).toBe(expected)
    })

    it('should build the news feed of an association', () => {
      const value = {
        scheme: 'https',
        host: 'musterkreis.tischtennislive.de',
      }
      const expected = 'https://musterkreis.tischtennislive.de/Export/RSS.aspx'

      expect(tischtennislive.feeds.getFeedUrl('news', { values: value })).toBe(expected)
    })

    it('should keep the http scheme of an association', () => {
      const value = {
        scheme: 'http',
        host: 'musterkreis.tischtennislive.de',
      }
      const expected = 'http://musterkreis.tischtennislive.de/Export/RSS.aspx'

      expect(tischtennislive.feeds.getFeedUrl('news', { values: value })).toBe(expected)
    })

    it('should return undefined for the news feed without a host', () => {
      const value = { scheme: 'https' }

      expect(tischtennislive.feeds.getFeedUrl('news', { values: value })).toBeUndefined()
    })

    it('should build the dates feed of an association', () => {
      const value = {
        scheme: 'https',
        host: 'musterkreis.tischtennislive.de',
      }
      const expected = 'https://musterkreis.tischtennislive.de/Export/RSS_Termine.aspx'

      expect(tischtennislive.feeds.getFeedUrl('dates', { values: value })).toBe(expected)
    })

    it('should build the documents feed of an association', () => {
      const value = {
        scheme: 'https',
        host: 'musterkreis.tischtennislive.de',
      }
      const expected = 'https://musterkreis.tischtennislive.de/Export/RSS_Dokumente.aspx'

      expect(tischtennislive.feeds.getFeedUrl('documents', { values: value })).toBe(expected)
    })

    it('should build the tournaments feed of an association', () => {
      const value = {
        scheme: 'https',
        host: 'musterkreis.tischtennislive.de',
      }
      const expected = 'https://musterkreis.tischtennislive.de/Export/Tischtennis/RSS_Turniere.aspx'

      expect(tischtennislive.feeds.getFeedUrl('tournaments', { values: value })).toBe(expected)
    })
  })

  describe('forSite', () => {
    it('should build the news feed on the host of an association page', () => {
      const value = 'https://musterkreis.tischtennislive.de/?L1=Ergebnisse&L2=TTStaffeln'
      const expected = 'https://musterkreis.tischtennislive.de/Export/RSS.aspx'
      const pageFeeds = tischtennislive.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('news')).toBe(expected)
    })

    it('should keep the http scheme of an association page', () => {
      const value = 'http://musterkreis.tischtennislive.de/?L1=Ergebnisse&L2=TTStaffeln'
      const expected = 'http://musterkreis.tischtennislive.de/Export/RSS.aspx'
      const pageFeeds = tischtennislive.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('news')).toBe(expected)
    })

    it('should build the results feed of a group on the host of a page', () => {
      const value = 'https://musterkreis.tischtennislive.de/?L1=Ergebnisse&L2=TTStaffeln'
      const params = { group: '1234' }
      const expected =
        'https://musterkreis.tischtennislive.de/Export/Tischtennis/RSS.aspx?Typ=Gruppe&ID=1234&Next=0'
      const pageFeeds = tischtennislive.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('group-results', { values: params })).toBe(expected)
    })

    it('should build the fixtures feed of a league on the host of a page', () => {
      const value = 'https://musterkreis.tischtennislive.de/?L1=Ergebnisse&L2=TTStaffeln'
      const params = { league: '56789' }
      const expected =
        'https://musterkreis.tischtennislive.de/Export/Tischtennis/RSS.aspx?Typ=Wett&ID=56789&Next=1'
      const pageFeeds = tischtennislive.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('league-fixtures', { values: params })).toBe(expected)
    })

    it('should return undefined for the group results feed of a page without a group', () => {
      const value = 'https://musterkreis.tischtennislive.de/?L1=Ergebnisse&L2=TTStaffeln'
      const pageFeeds = tischtennislive.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('group-results')).toBeUndefined()
    })

    it('should return undefined for a value that is no URL', () => {
      const value = 'not a url'

      expect(tischtennislive.feeds.forSite(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = tischtennislive.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [tischtennislive])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a results feed already on its main URL', () => {
      const value =
        'https://musterkreis.tischtennislive.de/Export/Tischtennis/RSS.aspx?Typ=Gruppe&ID=1234&Next=0'

      expect(getMainFeedUrl(value, [tischtennislive])).toBe(value)
    })

    it('should keep a news feed already on its main URL', () => {
      const value = 'https://musterkreis.tischtennislive.de/Export/RSS.aspx'

      expect(getMainFeedUrl(value, [tischtennislive])).toBe(value)
    })

    it('should keep a news feed over http', () => {
      const value = 'http://musterkreis.tischtennislive.de/Export/RSS.aspx'

      expect(getMainFeedUrl(value, [tischtennislive])).toBe(value)
    })

    it('should return undefined for a news feed on the apex domain', () => {
      const value = 'https://tischtennislive.de/Export/RSS.aspx'

      expect(getMainFeedUrl(value, [tischtennislive])).toBeUndefined()
    })

    it('should return undefined for a word in place of the group id', () => {
      const value =
        'https://musterkreis.tischtennislive.de/Export/Tischtennis/RSS.aspx?Typ=Gruppe&ID=herren&Next=0'

      expect(getMainFeedUrl(value, [tischtennislive])).toBeUndefined()
    })

    it('should return undefined for a word in place of the league id', () => {
      const value =
        'https://musterkreis.tischtennislive.de/Export/Tischtennis/RSS.aspx?Typ=Wett&ID=herren&Next=1'

      expect(getMainFeedUrl(value, [tischtennislive])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = tischtennislive.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(tischtennislive.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value =
        'https://musterkreis.tischtennislive.de/EXport/Tischtennis/RSS.aspx?Typ=Gruppe&ID=1234&Next=0'
      const page = tischtennislive.pages.readUrl(value)

      expect(page?.key).toBe('group')
      expect(page?.isLenientMatch).toBe(true)
    })
  })
})
