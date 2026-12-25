import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { legistar } from './legistar.js'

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
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(legistar, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(legistar.readUrl(value)).toBeUndefined()
  })

  it.each(rootPageCases)('should read %s as the %s page under its origin', (value, key, params) => {
    expectRead(legistar, [value, key, params], false, { base: [] })
  })

  it.each(refusedRootPageValues)('should return undefined for %s under its origin', (value) => {
    const options = { base: [] }

    expect(legistar.readUrl(value, options)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value =
      'https://madison.legistar.com/LEgislationDetail.aspx?ID=1065902&GUID=EFE087C2-C62A-40F9-B1F9-6E2975E86217'
    const page = legistar.readUrl(value)

    expect(page?.key).toBe('legislation')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(legistar, [value, key, params], true)
    })

    it.each(edgeRootPageCases)(
      'should read %s as the %s page under its origin',
      (value, key, params) => {
        expectRead(legistar, [value, key, params], true, { base: [] })
      },
    )
  })
})
