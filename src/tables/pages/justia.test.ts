import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { justia } from './justia.js'

const pageCases: Array<PageCase> = [
  [
    'https://dockets.justia.com/docket/california/cacdce/2:1983cv04953/670482',
    'docket',
    {
      state: 'california',
      court: 'cacdce',
      caseNumber: '2:1983cv04953',
      docketId: '670482',
      scheme: 'https',
    },
  ],
  [
    'https://dockets.justia.com/docket/california/cacdce/2:1983cv04953/670482/feed',
    'docket',
    {
      state: 'california',
      court: 'cacdce',
      caseNumber: '2:1983cv04953',
      docketId: '670482',
      scheme: 'https',
    },
  ],
  [
    'https://dockets.justia.com/docket/circuit-courts/ca1/16-1901',
    'docket',
    { court: 'ca1', caseNumber: '16-1901', scheme: 'https' },
  ],
  [
    'https://dockets.justia.com/docket/circuit-courts/ca1/16-1901/feed',
    'docket',
    { court: 'ca1', caseNumber: '16-1901', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://dockets.justia.com/docket/california/cacdce/2:1983cv04953/670482/',
    'docket',
    {
      state: 'california',
      court: 'cacdce',
      caseNumber: '2:1983cv04953',
      docketId: '670482',
      scheme: 'https',
    },
  ],
  [
    'https://dockets.justia.com/Docket/california/cacdce/2:1983cv04953/670482',
    'docket',
    {
      state: 'california',
      court: 'cacdce',
      caseNumber: '2:1983cv04953',
      docketId: '670482',
      scheme: 'https',
    },
  ],
]

describe('justia', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(justia, [value, key, params], false)
  })

  it('should return undefined for a list of cases', () => {
    const value = 'https://dockets.justia.com/browse/circuit-1/court-ca1'

    expect(justia.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(justia, [value, key, params], true)
    })
  })
})
