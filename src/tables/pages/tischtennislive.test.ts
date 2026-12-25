import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { tischtennislive } from './tischtennislive.js'

const pageCases: Array<PageCase> = [
  [
    'https://musterkreis.tischtennislive.de/',
    'association',
    { host: 'musterkreis.tischtennislive.de', scheme: 'https' },
  ],
  [
    'https://musterkreis.tischtennislive.de/?L1=Ergebnisse&L2=TTStaffeln&L2P=56789',
    'association',
    {
      L1: 'Ergebnisse',
      L2: 'TTStaffeln',
      L2P: '56789',
      host: 'musterkreis.tischtennislive.de',
      scheme: 'https',
    },
  ],
  [
    'https://musterkreis.tischtennislive.de/?L1=Ergebnisse&L2=TTStaffeln&L3=SpielUebersicht&Gruppe=1234',
    'association',
    {
      L1: 'Ergebnisse',
      L2: 'TTStaffeln',
      L3: 'SpielUebersicht',
      Gruppe: '1234',
      host: 'musterkreis.tischtennislive.de',
      scheme: 'https',
    },
  ],
  [
    'https://musterkreis.tischtennislive.de/?L1=Ergebnisse&L2=TTStaffeln&L3=SpielUebersicht&Gruppe=9999',
    'association',
    {
      L1: 'Ergebnisse',
      L2: 'TTStaffeln',
      L3: 'SpielUebersicht',
      Gruppe: '9999',
      host: 'musterkreis.tischtennislive.de',
      scheme: 'https',
    },
  ],
  [
    'http://musterkreis.tischtennislive.de/?L1=Ergebnisse&L2=TTStaffeln&L2P=56789',
    'association',
    {
      L1: 'Ergebnisse',
      L2: 'TTStaffeln',
      L2P: '56789',
      host: 'musterkreis.tischtennislive.de',
      scheme: 'http',
    },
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
]

describe('tischtennislive', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(tischtennislive, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(tischtennislive.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value =
      'https://musterkreis.tischtennislive.de/EXport/Tischtennis/RSS.aspx?Typ=Gruppe&ID=1234&Next=0'
    const page = tischtennislive.readUrl(value)

    expect(page?.key).toBe('group')
    expect(page?.isLenientMatch).toBe(true)
  })
})
