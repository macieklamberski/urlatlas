import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { courtlistener } from './courtlistener.js'

const pageCases: Array<PageCase> = [
  ['https://www.courtlistener.com/', 'home', {}],
  [
    'https://www.courtlistener.com/docket/4214664/national-veterans-legal-services-program-v-united-states/',
    'docket',
    { docketId: '4214664', slug: 'national-veterans-legal-services-program-v-united-states' },
  ],
  [
    'https://www.courtlistener.com/docket/4214664/10/national-veterans-legal-services-program-v-united-states/',
    'docket',
    {
      docketId: '4214664',
      entry: '10',
      slug: 'national-veterans-legal-services-program-v-united-states',
    },
  ],
  [
    'https://www.courtlistener.com/docket/4214664/10/1/national-veterans-legal-services-program-v-united-states/',
    'docket',
    {
      docketId: '4214664',
      entry: '10',
      attachment: '1',
      slug: 'national-veterans-legal-services-program-v-united-states',
    },
  ],
  ['https://www.courtlistener.com/docket/4214664/feed/', 'docket', { docketId: '4214664' }],
  ['https://www.courtlistener.com/podcast/court/scotus/', 'home', {}],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://www.courtlistener.com/docket/4214664/national-veterans-legal-services-program-v-united-states',
    'docket',
    { docketId: '4214664', slug: 'national-veterans-legal-services-program-v-united-states' },
  ],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.courtlistener.com/podcast/court/scotus/', 'https://www.courtlistener.com/'],
  [
    'https://www.courtlistener.com/docket/4214664/10/national-veterans-legal-services-program-v-united-states/',
    'https://www.courtlistener.com/docket/4214664/national-veterans-legal-services-program-v-united-states/',
  ],
  [
    'https://www.courtlistener.com/docket/4214664/feed/',
    'https://www.courtlistener.com/docket/4214664/_/',
  ],
]

describe('courtlistener', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(courtlistener, [value, key, params], false)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(courtlistener, [value, key, params], true)
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(courtlistener.getMainUrl(value)).toBe(expected)
  })

  it('should build the page of a docket with its case name', () => {
    const value = {
      docketId: '4214664',
      slug: 'nvlsp-v-united-states',
    }
    const expected = 'https://www.courtlistener.com/docket/4214664/nvlsp-v-united-states/'

    expect(courtlistener.buildUrl('docket', value)).toBe(expected)
  })
})
