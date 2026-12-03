import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
import { legistar } from './legistar.js'

const feedClaimCases: Array<FeedClaimCase> = []

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  [
    'https://springfield.legistar.com/Feed.ashx?M=LD&ID=1234567&GUID=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D',
    { key: 'legistar:legislation' },
  ],
  [
    'https://springfield.legistar.com/Feed.ashx?M=LD&amp;ID=1234567&amp;GUID=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D',
    { key: 'legistar:legislation' },
  ],
  [
    'http://springfield.legistar.com/Feed.ashx?M=LD&ID=1234567&GUID=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D',
    { key: 'legistar:legislation' },
  ],
  [
    'https://springfield.legistar.com/Feed.ashx?GUID=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D&ID=1234567&M=LD',
    { key: 'legistar:legislation' },
  ],
  [
    'https://springfield.legistar.com/Feed.ashx?M=CalendarDetail&ID=1234567&GUID=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D',
    { key: 'legistar:meeting' },
  ],
  [
    'http://springfield.legistar.com/Feed.ashx?M=CalendarDetail&ID=1234567&GUID=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D',
    { key: 'legistar:meeting' },
  ],
  [
    'https://springfield.legistar.com/Feed.ashx?M=CalendarDetail&ID=1234567&GUID=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D&Title=City+of+Springfield+-+Meeting+of+Park+Advisory+Commission+on+9%2f15%2f2026+at+4%3a00+PM',
    { key: 'legistar:meeting' },
  ],
]

const pageCases: Array<PageCase> = [
  [
    'https://madison.legistar.com/LegislationDetail.aspx?ID=1065902&GUID=EFE087C2-C62A-40F9-B1F9-6E2975E86217',
    'legislation',
    {
      host: 'madison.legistar.com',
      id: '1065902',
      guid: 'EFE087C2-C62A-40F9-B1F9-6E2975E86217',
      scheme: 'https',
    },
  ],
  [
    'https://a2gov.legistar.com/MeetingDetail.aspx?ID=1373416&GUID=351F7891-35DC-4AE5-BCED-DA4B7A00E804&Options=info|&Search=',
    'meeting',
    {
      host: 'a2gov.legistar.com',
      id: '1373416',
      guid: '351F7891-35DC-4AE5-BCED-DA4B7A00E804',
      scheme: 'https',
    },
  ],
  [
    'https://nashville.legistar.com/LegislationDetail.aspx?ID=6706761&GUID=053E478F-E646-4638-A793-24217381CB5E',
    'legislation',
    {
      host: 'nashville.legistar.com',
      id: '6706761',
      guid: '053E478F-E646-4638-A793-24217381CB5E',
      scheme: 'https',
    },
  ],
  [
    'https://a2gov.legistar.com/MeetingDetail.aspx?ID=1373416&GUID=351F7891-35DC-4AE5-BCED-DA4B7A00E804',
    'meeting',
    {
      host: 'a2gov.legistar.com',
      id: '1373416',
      guid: '351F7891-35DC-4AE5-BCED-DA4B7A00E804',
      scheme: 'https',
    },
  ],
  [
    'https://springfield.legistar.com/MeetingDetail.aspx?ID=1234567&GUID=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D',
    'meeting',
    {
      host: 'springfield.legistar.com',
      id: '1234567',
      guid: '0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D',
      scheme: 'https',
    },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://madison.legistar.com/legislationdetail.aspx?ID=1065902&GUID=EFE087C2-C62A-40F9-B1F9-6E2975E86217',
    'legislation',
    {
      host: 'madison.legistar.com',
      id: '1065902',
      guid: 'EFE087C2-C62A-40F9-B1F9-6E2975E86217',
      scheme: 'https',
    },
  ],
]

const refusedPageValues: Array<string> = [
  'https://madison.legistar.com/LegislationDetail.aspx?ID=1065902',
  'https://madison.legistar.com/LegislationDetail.aspx?ID=abc&GUID=EFE087C2-C62A-40F9-B1F9-6E2975E86217',
  'https://madison.legistar.com/LegislationDetail.aspx?ID=1065902&GUID=xyz',
  'https://madison.legistar.com/Calendar.aspx',
  'https://madison.legistar.com/DepartmentDetail.aspx?ID=17411&GUID=ED5B7181-AD76-4EF5-9730-729ACA9BFE9C',
  'https://example.com/LegislationDetail.aspx?ID=1065902&GUID=EFE087C2-C62A-40F9-B1F9-6E2975E86217',
  'https://example.com/MeetingDetail.aspx?ID=1234567&GUID=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D',
  'https://example.com/Feed.ashx?M=CalendarDetail&ID=1234567&GUID=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D&Title=Meeting',
  'https://example.com/Feed.ashx?GUID=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D&ID=1234567&M=CalendarDetail',
  'https://example.com/Feed.ashx?GUID=EFE087C2-C62A-40F9-B1F9-6E2975E86217&ID=1065902&M=LD',
  'https://example.com/Calendar.aspx',
  'https://example.com/MeetingDetail.aspx?ID=1373416&GUID=351F7891-35DC-4AE5-BCED-DA4B7A00E804',
  'https://example.com/MeetingDetail.aspx?ID=1234567&GUID=0a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d',
  'https://example.com/LegislationDetail.aspx?ID=1234567&GUID=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D',
  'https://example.com/',
  'https://springfield.legistar.com/Feed.ashx?M=LD&amp;ID=1234567&amp;GUID=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D',
  'https://springfield.legistar.com/Feed.ashx?M=CalendarDetail&ID=1234567&GUID=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D&Title=City+of+Springfield+-+Meeting+of+Park+Advisory+Commission+on+9%2f15%2f2026+at+4%3a00+PM',
  'not-a-url',
]

const rootPageCases: Array<PageCase> = [
  [
    'https://madison.legistar.com/LegislationDetail.aspx?ID=1065902&GUID=EFE087C2-C62A-40F9-B1F9-6E2975E86217',
    'legislation',
    {
      id: '1065902',
      guid: 'EFE087C2-C62A-40F9-B1F9-6E2975E86217',
      scheme: 'https',
      host: 'madison.legistar.com',
    },
  ],
  [
    'https://a2gov.legistar.com/MeetingDetail.aspx?ID=1373416&GUID=351F7891-35DC-4AE5-BCED-DA4B7A00E804&Options=info|&Search=',
    'meeting',
    {
      id: '1373416',
      guid: '351F7891-35DC-4AE5-BCED-DA4B7A00E804',
      scheme: 'https',
      host: 'a2gov.legistar.com',
    },
  ],
  [
    'https://example.com/LegislationDetail.aspx?ID=1065902&GUID=EFE087C2-C62A-40F9-B1F9-6E2975E86217',
    'legislation',
    {
      id: '1065902',
      guid: 'EFE087C2-C62A-40F9-B1F9-6E2975E86217',
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/MeetingDetail.aspx?ID=1234567&GUID=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D',
    'meeting',
    {
      id: '1234567',
      guid: '0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D',
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://nashville.legistar.com/LegislationDetail.aspx?ID=6706761&GUID=053E478F-E646-4638-A793-24217381CB5E',
    'legislation',
    {
      id: '6706761',
      guid: '053E478F-E646-4638-A793-24217381CB5E',
      scheme: 'https',
      host: 'nashville.legistar.com',
    },
  ],
  [
    'https://example.com/MeetingDetail.aspx?ID=1373416&GUID=351F7891-35DC-4AE5-BCED-DA4B7A00E804',
    'meeting',
    {
      id: '1373416',
      guid: '351F7891-35DC-4AE5-BCED-DA4B7A00E804',
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://a2gov.legistar.com/MeetingDetail.aspx?ID=1373416&GUID=351F7891-35DC-4AE5-BCED-DA4B7A00E804',
    'meeting',
    {
      id: '1373416',
      guid: '351F7891-35DC-4AE5-BCED-DA4B7A00E804',
      scheme: 'https',
      host: 'a2gov.legistar.com',
    },
  ],
  [
    'https://springfield.legistar.com/MeetingDetail.aspx?ID=1234567&GUID=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D',
    'meeting',
    {
      id: '1234567',
      guid: '0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D',
      scheme: 'https',
      host: 'springfield.legistar.com',
    },
  ],
  [
    'https://example.com/MeetingDetail.aspx?ID=1234567&GUID=0a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d',
    'meeting',
    {
      id: '1234567',
      guid: '0a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d',
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/LegislationDetail.aspx?ID=1234567&GUID=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D',
    'legislation',
    {
      id: '1234567',
      guid: '0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D',
      scheme: 'https',
      host: 'example.com',
    },
  ],
]

const edgeRootPageCases: Array<PageCase> = [
  [
    'https://madison.legistar.com/legislationdetail.aspx?ID=1065902&GUID=EFE087C2-C62A-40F9-B1F9-6E2975E86217',
    'legislation',
    {
      id: '1065902',
      guid: 'EFE087C2-C62A-40F9-B1F9-6E2975E86217',
      scheme: 'https',
      host: 'madison.legistar.com',
    },
  ],
]

const refusedRootPageValues: Array<string> = []

describe('legistar', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = legistar.feeds.readUrl(value)

      expect(legistar.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a legislation page', () => {
      const value =
        'https://springfield.legistar.com/LegislationDetail.aspx?ID=1234567&GUID=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D'

      expect(legistar.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed without a GUID', () => {
      const value = 'https://springfield.legistar.com/Feed.ashx?M=LD&ID=1234567'

      expect(legistar.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a calendar feed', () => {
      const value =
        'https://springfield.legistar.com/Feed.ashx?M=Calendar&ID=1234567&GUID=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D&Mode=All'

      expect(legistar.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed query on another path', () => {
      const value =
        'https://springfield.legistar.com/Other.ashx?M=LD&ID=1234567&GUID=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D'

      expect(legistar.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value =
        'https://legistar.example.com/Feed.ashx?M=LD&ID=1234567&GUID=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D'

      expect(legistar.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value =
        'https://www.legistar.com/Feed.ashx?M=LD&ID=1234567&GUID=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D'

      expect(legistar.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value =
        'https://legistar.com/Feed.ashx?M=LD&ID=1234567&GUID=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D'

      expect(legistar.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a value that is no URL', () => {
      const value = 'not a url'

      expect(legistar.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a record id that is not digits', () => {
      const value =
        'https://springfield.legistar.com/Feed.ashx?M=LD&ID=agenda&GUID=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D'

      expect(legistar.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a GUID that is not hex digits and hyphens', () => {
      const value = 'https://springfield.legistar.com/Feed.ashx?M=LD&ID=1234567&GUID=not-a-guid'

      expect(legistar.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a legislation feed with its path and query in lowercase', () => {
      const value =
        'https://springfield.legistar.com/feed.ashx?m=ld&id=1234567&guid=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D'

      expect(legistar.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(legistar.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the legislation feed of a record on a Legistar host', () => {
      const value =
        'https://springfield.legistar.com/LegislationDetail.aspx?ID=1234567&GUID=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D'
      const params = {
        id: '1234567',
        guid: '0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D',
      }
      const expected =
        'https://springfield.legistar.com/Feed.ashx?M=LD&ID=1234567&GUID=0a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d'
      const pageFeeds = legistar.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('legislation', { values: params })).toBe(expected)
    })

    it('should build the meeting feed of a record on a Legistar host', () => {
      const value =
        'https://springfield.legistar.com/MeetingDetail.aspx?ID=1234567&GUID=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D'
      const params = {
        id: '1234567',
        guid: '0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D',
      }
      const expected =
        'https://springfield.legistar.com/Feed.ashx?M=CalendarDetail&ID=1234567&GUID=0a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d'
      const pageFeeds = legistar.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('meeting', { values: params })).toBe(expected)
    })

    it('should keep the scheme of an http page', () => {
      const value = 'http://springfield.legistar.com/Calendar.aspx'
      const params = {
        id: '1234567',
        guid: '0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D',
      }
      const expected =
        'http://springfield.legistar.com/Feed.ashx?M=CalendarDetail&ID=1234567&GUID=0a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d'
      const pageFeeds = legistar.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('meeting', { values: params })).toBe(expected)
    })

    it('should build the legislation feed of a record on a custom domain', () => {
      const value = 'https://example.com/LegislationDetail.aspx'
      const params = {
        id: '1234567',
        guid: '0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D',
      }
      const expected =
        'https://example.com/Feed.ashx?M=LD&ID=1234567&GUID=0a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d'
      const pageFeeds = legistar.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('legislation', { values: params })).toBe(expected)
    })

    it('should return undefined for the legislation feed without a GUID', () => {
      const value = 'https://springfield.legistar.com/LegislationDetail.aspx'
      const params = { id: '1234567' }
      const pageFeeds = legistar.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('legislation', { values: params })).toBeUndefined()
    })

    it('should return undefined for a record id that is not digits', () => {
      const value = 'https://springfield.legistar.com/LegislationDetail.aspx'
      const params = {
        id: 'agenda',
        guid: '0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D',
      }
      const pageFeeds = legistar.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('legislation', { values: params })).toBeUndefined()
    })

    it('should return undefined for a GUID that is not hex digits and hyphens', () => {
      const value = 'https://springfield.legistar.com/MeetingDetail.aspx'
      const params = {
        id: '1234567',
        guid: 'not-a-guid',
      }
      const pageFeeds = legistar.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('meeting', { values: params })).toBeUndefined()
    })

    it('should return undefined without the page of a site', () => {
      const value = {
        id: '1234567',
        guid: '0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D',
      }

      expect(legistar.feeds.getFeedUrl('legislation', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the meeting feed of a record with its hint', () => {
      const value = 'https://example.com/MeetingDetail.aspx'
      const params = {
        id: '1234567',
        guid: '0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/Feed.ashx?M=CalendarDetail&ID=1234567&GUID=0a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d',
        hint: { key: 'legistar:meeting' },
      }
      const pageFeeds = legistar.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('meeting', { values: params })).toEqual(expected)
    })
  })

  describe('forSite', () => {
    it('should return undefined for a value that is no URL', () => {
      const value = 'not a url'

      expect(legistar.feeds.forSite(value)).toBeUndefined()
    })
  })

  describe('readUrl', () => {
    it('should read a legislation feed under the root of a custom domain', () => {
      const value =
        'https://example.com/Feed.ashx?M=LD&ID=1065902&GUID=EFE087C2-C62A-40F9-B1F9-6E2975E86217'
      const options = { base: [] }
      const expected = {
        id: '1065902',
        guid: 'efe087c2-c62a-40f9-b1f9-6e2975e86217',
        scheme: 'https',
        host: 'example.com',
      }
      const feed = legistar.feeds.readUrl(value, options)

      expect(feed?.key).toBe('legislation')
      expect(feed?.values).toEqual(expected)
    })

    it('should read a meeting feed with a title under the root of a custom domain', () => {
      const value =
        'https://example.com/Feed.ashx?M=CalendarDetail&ID=1234567&GUID=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D&Title=Meeting'
      const options = { base: [] }
      const expected = {
        id: '1234567',
        guid: '0a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d',
        scheme: 'https',
        host: 'example.com',
      }
      const feed = legistar.feeds.readUrl(value, options)

      expect(feed?.key).toBe('meeting')
      expect(feed?.values).toEqual(expected)
    })

    it('should return undefined for a meeting feed on a custom domain without a host', () => {
      const value =
        'https://example.com/Feed.ashx?M=CalendarDetail&ID=1234567&GUID=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D'

      expect(legistar.feeds.readUrl(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should write a feed with ampersand entities with plain ampersands', () => {
      const value =
        'https://springfield.legistar.com/Feed.ashx?M=LD&amp;ID=1234567&amp;GUID=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D'
      const expected =
        'https://springfield.legistar.com/Feed.ashx?M=LD&ID=1234567&GUID=0a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d'

      expect(getMainFeedUrl(value, [legistar])).toBe(expected)
    })

    it('should write the GUID of a feed in lowercase', () => {
      const value =
        'https://springfield.legistar.com/Feed.ashx?GUID=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D&ID=1234567&M=LD'
      const expected =
        'https://springfield.legistar.com/Feed.ashx?M=LD&ID=1234567&GUID=0a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d'

      expect(getMainFeedUrl(value, [legistar])).toBe(expected)
    })

    it('should keep a legislation feed already on its main URL', () => {
      const value =
        'https://springfield.legistar.com/Feed.ashx?M=LD&ID=1234567&GUID=0a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d'

      expect(getMainFeedUrl(value, [legistar])).toBe(value)
    })

    it('should return undefined for a feed with a lowercase path and query', () => {
      const value =
        'https://springfield.legistar.com/feed.ashx?m=ld&id=1234567&guid=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D'

      expect(getMainFeedUrl(value, [legistar])).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value =
        'https://example.com/Feed.ashx?M=LD&ID=1234567&GUID=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D'

      expect(getMainFeedUrl(value, [legistar])).toBeUndefined()
    })

    it('should return undefined for a record id that is not digits', () => {
      const value =
        'https://springfield.legistar.com/Feed.ashx?M=LD&amp;ID=agenda&amp;GUID=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D'

      expect(getMainFeedUrl(value, [legistar])).toBeUndefined()
    })

    it('should return undefined for a GUID that is not hex digits and hyphens', () => {
      const value =
        'https://springfield.legistar.com/Feed.ashx?M=LD&amp;ID=1234567&amp;GUID=not-a-guid'

      expect(getMainFeedUrl(value, [legistar])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = legistar.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(legistar.pages.readUrl(value)).toBeUndefined()
    })

    it.each(rootPageCases)(
      'should read %s as the %s page under its origin',
      (value, key, params) => {
        const options = { base: [] }
        const page: UrlMatch<string, UrlRow> | undefined = legistar.pages.readUrl(value, options)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
        expect(page?.isLenientMatch).not.toBe(true)
      },
    )

    it.each(refusedRootPageValues)('should return undefined for %s under its origin', (value) => {
      const options = { base: [] }

      expect(legistar.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value =
        'https://madison.legistar.com/LEgislationDetail.aspx?ID=1065902&GUID=EFE087C2-C62A-40F9-B1F9-6E2975E86217'
      const page = legistar.pages.readUrl(value)

      expect(page?.key).toBe('legislation')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = legistar.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })

      it.each(edgeRootPageCases)(
        'should read %s as the %s page under its origin',
        (value, key, params) => {
          const options = { base: [] }
          const page: UrlMatch<string, UrlRow> | undefined = legistar.pages.readUrl(value, options)

          expect(page?.key).toBe(key)
          expect(page?.values).toEqual(params)
        },
      )
    })
  })
})
