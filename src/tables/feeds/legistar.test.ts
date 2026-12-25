import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase } from '../../platforms/cases.js'
import { expectFeedHint } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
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

describe('legistar', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(legistar, [value, expected], false)
    })

    it('should return undefined for a legislation page', () => {
      const value =
        'https://springfield.legistar.com/LegislationDetail.aspx?ID=1234567&GUID=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D'

      expect(legistar.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed without a GUID', () => {
      const value = 'https://springfield.legistar.com/Feed.ashx?M=LD&ID=1234567'

      expect(legistar.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a calendar feed', () => {
      const value =
        'https://springfield.legistar.com/Feed.ashx?M=Calendar&ID=1234567&GUID=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D&Mode=All'

      expect(legistar.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed query on another path', () => {
      const value =
        'https://springfield.legistar.com/Other.ashx?M=LD&ID=1234567&GUID=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D'

      expect(legistar.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value =
        'https://legistar.example.com/Feed.ashx?M=LD&ID=1234567&GUID=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D'

      expect(legistar.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value =
        'https://www.legistar.com/Feed.ashx?M=LD&ID=1234567&GUID=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D'

      expect(legistar.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value =
        'https://legistar.com/Feed.ashx?M=LD&ID=1234567&GUID=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D'

      expect(legistar.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a value that is no URL', () => {
      const value = 'not a url'

      expect(legistar.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a record id that is not digits', () => {
      const value =
        'https://springfield.legistar.com/Feed.ashx?M=LD&ID=agenda&GUID=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D'

      expect(legistar.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a GUID that is not hex digits and hyphens', () => {
      const value = 'https://springfield.legistar.com/Feed.ashx?M=LD&ID=1234567&GUID=not-a-guid'

      expect(legistar.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a legislation feed with its path and query in lowercase', () => {
      const value =
        'https://springfield.legistar.com/feed.ashx?m=ld&id=1234567&guid=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D'

      expect(legistar.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(legistar, [value, expected], true)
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
      const pageFeeds = legistar.forSite(value)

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
      const pageFeeds = legistar.forSite(value)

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
      const pageFeeds = legistar.forSite(value)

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
      const pageFeeds = legistar.forSite(value)

      expect(pageFeeds?.getFeedUrl('legislation', { values: params })).toBe(expected)
    })

    it('should return undefined for a record id that is not digits', () => {
      const value = 'https://springfield.legistar.com/LegislationDetail.aspx'
      const params = {
        id: 'agenda',
        guid: '0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D',
      }
      const pageFeeds = legistar.forSite(value)

      expect(pageFeeds?.getFeedUrl('legislation', { values: params })).toBeUndefined()
    })

    it('should return undefined for a GUID that is not hex digits and hyphens', () => {
      const value = 'https://springfield.legistar.com/MeetingDetail.aspx'
      const params = {
        id: '1234567',
        guid: 'not-a-guid',
      }
      const pageFeeds = legistar.forSite(value)

      expect(pageFeeds?.getFeedUrl('meeting', { values: params })).toBeUndefined()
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
      const pageFeeds = legistar.forSite(value)

      expect(pageFeeds?.getFeedEntry('meeting', { values: params })).toEqual(expected)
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
      const feed = legistar.readUrl(value, options)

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
      const feed = legistar.readUrl(value, options)

      expect(feed?.key).toBe('meeting')
      expect(feed?.values).toEqual(expected)
    })

    it('should return undefined for a meeting feed on a custom domain without a host', () => {
      const value =
        'https://example.com/Feed.ashx?M=CalendarDetail&ID=1234567&GUID=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D'

      expect(legistar.readUrl(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should write a feed with ampersand entities with plain ampersands', () => {
      const value =
        'https://springfield.legistar.com/Feed.ashx?M=LD&amp;ID=1234567&amp;GUID=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D'
      const expected =
        'https://springfield.legistar.com/Feed.ashx?M=LD&ID=1234567&GUID=0a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d'

      expect(legistar.getMainFeedUrl(value)).toBe(expected)
    })

    it('should write the GUID of a feed in lowercase', () => {
      const value =
        'https://springfield.legistar.com/Feed.ashx?GUID=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D&ID=1234567&M=LD'
      const expected =
        'https://springfield.legistar.com/Feed.ashx?M=LD&ID=1234567&GUID=0a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d'

      expect(legistar.getMainFeedUrl(value)).toBe(expected)
    })

    it('should keep a legislation feed already on its main URL', () => {
      const value =
        'https://springfield.legistar.com/Feed.ashx?M=LD&ID=1234567&GUID=0a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d'

      expect(legistar.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for a feed with a lowercase path and query', () => {
      const value =
        'https://springfield.legistar.com/feed.ashx?m=ld&id=1234567&guid=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D'

      expect(legistar.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value =
        'https://example.com/Feed.ashx?M=LD&ID=1234567&GUID=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D'

      expect(legistar.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a record id that is not digits', () => {
      const value =
        'https://springfield.legistar.com/Feed.ashx?M=LD&amp;ID=agenda&amp;GUID=0A1B2C3D-4E5F-4A6B-8C7D-9E0F1A2B3C4D'

      expect(legistar.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a GUID that is not hex digits and hyphens', () => {
      const value =
        'https://springfield.legistar.com/Feed.ashx?M=LD&amp;ID=1234567&amp;GUID=not-a-guid'

      expect(legistar.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
