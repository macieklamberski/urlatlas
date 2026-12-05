import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { steam } from './steam.js'

const playerCases: Array<PlayerCase> = [
  ['https://store.steampowered.com/widget/355060/', 'app', { appId: '355060' }],
  [
    'https://store.steampowered.com/widget/249610/30245/',
    'app',
    { appId: '249610', subId: '30245' },
  ],
  ['https://store.steampowered.com/app/355060/', 'app', { appId: '355060' }],
  [
    'https://store.steampowered.com/app/355060/Sebastien_Loeb_Rally_EVO/',
    'app',
    { appId: '355060', slug: 'Sebastien_Loeb_Rally_EVO' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://store.steampowered.com/widget/355060', 'app', { appId: '355060' }],
]

const refusedPlayerValues: Array<string> = [
  'https://store.steampowered.com/widget/half-life/',
  'https://store.steampowered.com/widget/355060/abc',
  'https://store.steampowered.com/widget/news',
  'https://store.steampowered.com/Widget/355060/',
  'https://store.steampowered.com/sub/62345/',
  'https://evil.test/widget/355060',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://store.steampowered.com/widget/249610/30245/?t=Top-down%2C%202.5D%20action&l=german',
    'https://store.steampowered.com/widget/249610/30245/',
  ],
  [
    'https://store.steampowered.com/app/355060/Sebastien_Loeb_Rally_EVO/',
    'https://store.steampowered.com/widget/355060/',
  ],
  ['http://store.steampowered.com/widget/355060/', 'https://store.steampowered.com/widget/355060/'],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://store.steampowered.com/widget/355060', 'https://store.steampowered.com/widget/355060/'],
]

describe('steam', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(steam, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(steam.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(steam, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(steam, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(steam, [value, expected], true)
    })
  })
})
