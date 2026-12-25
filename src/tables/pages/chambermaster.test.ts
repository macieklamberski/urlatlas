import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { chambermaster } from './chambermaster.js'

const pageCases: Array<PageCase> = [
  [
    'https://business.example.com/events',
    'events',
    { scheme: 'https', host: 'business.example.com' },
  ],
  [
    'https://business.example.com/list/searchalpha/a',
    'directory',
    { scheme: 'https', host: 'business.example.com' },
  ],
  ['https://members.example.com/jobs', 'jobs', { scheme: 'https', host: 'members.example.com' }],
  [
    'https://members.example.com/hotdeals',
    'hotDeals',
    { scheme: 'https', host: 'members.example.com' },
  ],
  [
    'https://members.example.com/marketspace',
    'marketSpace',
    { scheme: 'https', host: 'members.example.com' },
  ],
  [
    'https://business.example.com/marketplace/detail/165/a-listing',
    'marketSpace',
    { scheme: 'https', host: 'business.example.com' },
  ],
  [
    'https://members.example.com/news/details/new-logo',
    'news',
    { scheme: 'https', host: 'members.example.com' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://business.example.com/Events/Calendar',
    'events',
    { scheme: 'https', host: 'business.example.com' },
  ],
  [
    'https://www.example.com/MemberToMember/',
    'memberToMember',
    { scheme: 'https', host: 'www.example.com' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://examplechamber.memberzone.com/events',
  'https://examplechamber.chambermaster.com/jobs',
  'https://www.example.com/',
  'https://www.example.com/about',
]

describe('chambermaster', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(chambermaster, [value, key, params], false, { isAnyHost: true })
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    const options = { isAnyHost: true }

    expect(chambermaster.readUrl(value, options)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://business.example.com/Events'
    const options = { isAnyHost: true }
    const page = chambermaster.readUrl(value, options)

    expect(page?.key).toBe('events')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(chambermaster, [value, key, params], true, { isAnyHost: true })
    })
  })
})
