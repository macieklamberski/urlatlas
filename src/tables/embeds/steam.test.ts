import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { steam } from './steam.js'

const embedCases: Array<EmbedCase> = [
  ['https://store.steampowered.com/widget/355060/', 'app', { appId: '355060' }],
  [
    'https://store.steampowered.com/widget/249610/30245/',
    'app',
    { appId: '249610', subId: '30245' },
  ],
  [
    'https://store.steampowered.com/widget/249610/?t=Top-down%20action',
    'app',
    { appId: '249610', t: 'Top-down action' },
  ],
  ['https://store.steampowered.com/app/355060/', 'app', { appId: '355060' }],
  [
    'https://store.steampowered.com/app/355060/Sebastien_Loeb_Rally_EVO/',
    'app',
    { appId: '355060', slug: 'Sebastien_Loeb_Rally_EVO' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://store.steampowered.com/widget/355060', 'app', { appId: '355060' }],
]

const refusedEmbedValues: Array<string> = [
  'https://store.steampowered.com/widget/half-life/',
  'https://store.steampowered.com/widget/355060/abc',
  'https://store.steampowered.com/widget/news',
  'https://store.steampowered.com/Widget/355060/',
  'https://store.steampowered.com/sub/62345/',
  'https://evil.test/widget/355060',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://store.steampowered.com/widget/249610/30245/?t=Top-down%2C%202.5D%20action&l=german',
    'https://store.steampowered.com/widget/249610/30245/?t=Top-down,%202.5D%20action',
  ],
  [
    'https://store.steampowered.com/app/355060/Sebastien_Loeb_Rally_EVO/',
    'https://store.steampowered.com/widget/355060/',
  ],
  ['http://store.steampowered.com/widget/355060/', 'https://store.steampowered.com/widget/355060/'],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://store.steampowered.com/widget/355060', 'https://store.steampowered.com/widget/355060/'],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  ['https://store.steampowered.com/widget/355060/', 'https://store.steampowered.com/app/355060/'],
  [
    'https://store.steampowered.com/widget/249610/30245/',
    'https://store.steampowered.com/app/249610/',
  ],
  [
    'https://store.steampowered.com/app/355060/Sebastien_Loeb_Rally_EVO/',
    'https://store.steampowered.com/app/355060/',
  ],
]

describe('steam', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(steam, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(steam.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(steam, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(steam.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(steam, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(steam, [value, expected], true)
    })
  })
})
