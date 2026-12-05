import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { airtable } from './airtable.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://airtable.com/embed/appmHSMnV4Q1S4cWh/shrMnUTYyzmsdX8JT',
    'view',
    { baseId: 'appmHSMnV4Q1S4cWh', shareId: 'shrMnUTYyzmsdX8JT' },
  ],
  [
    'https://airtable.com/appmHSMnV4Q1S4cWh/shrMnUTYyzmsdX8JT',
    'view',
    { baseId: 'appmHSMnV4Q1S4cWh', shareId: 'shrMnUTYyzmsdX8JT' },
  ],
  ['https://airtable.com/embed/shrIBFxXbBGxNv8at', 'view', { shareId: 'shrIBFxXbBGxNv8at' }],
  ['https://airtable.com/shrIBFxXbBGxNv8at', 'view', { shareId: 'shrIBFxXbBGxNv8at' }],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://www.airtable.com/embed/appmHSMnV4Q1S4cWh/shrMnUTYyzmsdX8JT',
    'view',
    { baseId: 'appmHSMnV4Q1S4cWh', shareId: 'shrMnUTYyzmsdX8JT' },
  ],
  ['https://airtable.com/embed/shrIBFxXbBGxNv8at/', 'view', { shareId: 'shrIBFxXbBGxNv8at' }],
]

const refusedPlayerValues: Array<string> = [
  'https://airtable.com/embed/appNrensvKp1phKGL/pag2pXXhhCSeiIsNS',
  'https://airtable.com/embed/APPpn49lnv0PpxG1q/shrXmb9QweRXyZEx5',
  'https://airtable.com/embed/tblintCULGzj4AyEW/shrMnUTYyzmsdX8JT',
  'https://airtable.com/embed/SHRIBFxXbBGxNv8at',
  'https://airtable.com/EMBED/shrIBFxXbBGxNv8at',
  'https://airtable.com/embed/appmHSMnV4Q1S4cWh',
  'https://airtable.com/embed/appmHSMnV4Q1S4cWh/shrMnUTYyzmsdX8JT/extra',
  'https://airtable.com/frame/shrIBFxXbBGxNv8at',
  'https://airtable.com/x/embed/shrIBFxXbBGxNv8at',
  'https://static.airtable.com/embed/shrIBFxXbBGxNv8at',
  'https://evil.test/embed/appmHSMnV4Q1S4cWh/shrMnUTYyzmsdX8JT',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://airtable.com/appmHSMnV4Q1S4cWh/shrMnUTYyzmsdX8JT',
    'https://airtable.com/embed/appmHSMnV4Q1S4cWh/shrMnUTYyzmsdX8JT',
  ],
  [
    'https://airtable.com/embed/appmHSMnV4Q1S4cWh/shrMnUTYyzmsdX8JT?backgroundColor=orange&viewControls=on',
    'https://airtable.com/embed/appmHSMnV4Q1S4cWh/shrMnUTYyzmsdX8JT',
  ],
  ['https://airtable.com/shrIBFxXbBGxNv8at', 'https://airtable.com/embed/shrIBFxXbBGxNv8at'],
  [
    'https://airtable.com/embed/shrE7dlveXvI2pz1S?backgroundColor=gray&layout=card',
    'https://airtable.com/embed/shrE7dlveXvI2pz1S',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.airtable.com/appmHSMnV4Q1S4cWh/shrMnUTYyzmsdX8JT/',
    'https://airtable.com/embed/appmHSMnV4Q1S4cWh/shrMnUTYyzmsdX8JT',
  ],
]

describe('airtable', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(airtable, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(airtable.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(airtable, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(airtable, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(airtable, [value, expected], true)
    })
  })
})
