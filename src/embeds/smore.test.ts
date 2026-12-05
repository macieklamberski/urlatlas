import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { smore } from './smore.js'

const playerCases: Array<PlayerCase> = [
  ['https://app.smore.com/n/5h2uw?embedded', 'newsletter', { key: '5h2uw' }],
  ['https://app.smore.com/n/5h2uw', 'newsletter', { key: '5h2uw' }],
  [
    'https://app.smore.com/n/5h2uw-beardie-beat',
    'newsletter',
    { key: '5h2uw', slug: 'beardie-beat' },
  ],
  ['https://app.smore.com/n/2GC5U', 'newsletter', { key: '2GC5U' }],
  ['https://secure.smore.com/n/mbv7u?embed=1', 'newsletter', { key: 'mbv7u' }],
  ['https://secure.smore.com/5h2uw', 'newsletter', { key: '5h2uw' }],
  [
    'https://www.smore.com/2gc5u-mediawijsheid?embed=1',
    'newsletter',
    { key: '2gc5u', slug: 'mediawijsheid' },
  ],
  ['https://www.smore.com/dwh1e', 'newsletter', { key: 'dwh1e' }],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://smore.com/dwh1e', 'newsletter', { key: 'dwh1e' }],
  ['https://app.smore.com/N/5h2uw?embedded', 'newsletter', { key: '5h2uw' }],
  ['https://app.smore.com/n/5h2uw/', 'newsletter', { key: '5h2uw' }],
]

const refusedPlayerValues: Array<string> = [
  'https://app.smore.com/n/5h2uw/extra?embedded',
  'https://app.smore.com/x/5h2uw?embedded',
  'https://www.smore.com/x/2gc5u-mediawijsheid?embed=1',
  'https://www.smore.com/-mediawijsheid?embed=1',
  'https://app.smore.com/n/..%2Fx?embedded',
  'https://evil.test/n/5h2uw?embedded',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://app.smore.com/n/5h2uw', 'https://app.smore.com/n/5h2uw?embedded'],
  [
    'https://app.smore.com/n/2gc5u-mediawijsheid?embedded',
    'https://app.smore.com/n/2gc5u?embedded',
  ],
  ['https://secure.smore.com/n/mbv7u?embed=1', 'https://app.smore.com/n/mbv7u?embedded'],
  [
    'http://www.smore.com/eddk-weebly-com-for-eportfolios?embed=1',
    'https://app.smore.com/n/eddk?embedded',
  ],
  [
    'https://www.smore.com/2GC5U-mediawijsheid?embed=1&utm_source=newsletter',
    'https://app.smore.com/n/2GC5U?embedded',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://smore.com/dwh1e/', 'https://app.smore.com/n/dwh1e?embedded'],
]

describe('smore', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(smore, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(smore.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(smore, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(smore, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(smore, [value, expected], true)
    })
  })
})
