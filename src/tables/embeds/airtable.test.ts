import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { airtable } from './airtable.js'

const embedCases: Array<EmbedCase> = [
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
  [
    'https://airtable.com/embed/appomwbUakbe7zbhp/pagEufaCpgI8znFlq/form',
    'form',
    { baseId: 'appomwbUakbe7zbhp', interfaceId: 'pagEufaCpgI8znFlq' },
  ],
  [
    'https://airtable.com/appomwbUakbe7zbhp/pagEufaCpgI8znFlq/form',
    'form',
    { baseId: 'appomwbUakbe7zbhp', interfaceId: 'pagEufaCpgI8znFlq' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://www.airtable.com/embed/appmHSMnV4Q1S4cWh/shrMnUTYyzmsdX8JT',
    'view',
    { baseId: 'appmHSMnV4Q1S4cWh', shareId: 'shrMnUTYyzmsdX8JT' },
  ],
  ['https://airtable.com/embed/shrIBFxXbBGxNv8at/', 'view', { shareId: 'shrIBFxXbBGxNv8at' }],
  [
    'https://airtable.com/embed/appomwbUakbe7zbhp/pagEufaCpgI8znFlq/form/',
    'form',
    { baseId: 'appomwbUakbe7zbhp', interfaceId: 'pagEufaCpgI8znFlq' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://airtable.com/embed/appNrensvKp1phKGL/pag2pXXhhCSeiIsNS',
  'https://airtable.com/embed/appomwbUakbe7zbhp/pagEufaCpgI8znFlq/grid',
  'https://airtable.com/embed/appomwbUakbe7zbhp/pagEufaCpgI8znFlq/FORM',
  'https://airtable.com/embed/appomwbUakbe7zbhp/shrEufaCpgI8znFlq/form',
  'https://airtable.com/embed/appomwbUakbe7zbhp/pagEufaCpgI8znFlq/form/extra',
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

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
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
  [
    'https://airtable.com/embed/appWPTGqZmUcs3NWu/pagZEn4i6lgq9wnwh/form?layout=responsive',
    'https://airtable.com/embed/appWPTGqZmUcs3NWu/pagZEn4i6lgq9wnwh/form',
  ],
  [
    'https://airtable.com/appomwbUakbe7zbhp/pagEufaCpgI8znFlq/form',
    'https://airtable.com/embed/appomwbUakbe7zbhp/pagEufaCpgI8znFlq/form',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.airtable.com/appmHSMnV4Q1S4cWh/shrMnUTYyzmsdX8JT/',
    'https://airtable.com/embed/appmHSMnV4Q1S4cWh/shrMnUTYyzmsdX8JT',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  ['https://airtable.com/embed/shrIBFxXbBGxNv8at', 'https://airtable.com/shrIBFxXbBGxNv8at'],
  [
    'https://airtable.com/embed/appmHSMnV4Q1S4cWh/shrMnUTYyzmsdX8JT',
    'https://airtable.com/appmHSMnV4Q1S4cWh/shrMnUTYyzmsdX8JT',
  ],
  [
    'https://airtable.com/embed/appomwbUakbe7zbhp/pagEufaCpgI8znFlq/form',
    'https://airtable.com/appomwbUakbe7zbhp/pagEufaCpgI8znFlq/form',
  ],
]

const builtMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://airtable.com/embed/appmHSMnV4Q1S4cWh/shrMnUTYyzmsdX8JT',
    'https://airtable.com/embed/appmHSMnV4Q1S4cWh/shrMnUTYyzmsdX8JT',
  ],
]

describe('airtable', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(airtable, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(airtable.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(airtable, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(airtable.getPageUrl(value)).toBe(expected)
  })

  it.each(builtMainUrlCases)('should build %s back from its values', (value, expected) => {
    const read = airtable.readUrl(value)

    expect(read && airtable.buildUrl(read.key, read.values)).toBe(expected)
  })

  it('should build a view without its base', () => {
    expect(airtable.buildUrl('view', { shareId: 'shrMnUTYyzmsdX8JT' })).toBe(
      'https://airtable.com/embed/shrMnUTYyzmsdX8JT',
    )
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(airtable, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(airtable, [value, expected], true)
    })
  })
})
