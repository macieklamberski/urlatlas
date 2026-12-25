import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { zeemaps } from './zeemaps.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://www.zeemaps.com/pub?group=3418648&legend=1&nopdf=1&search=1&nomobile=1&locate=1&add=1',
    'map',
    { group: '3418648' },
  ],
  [
    'https://www.zeemaps.com/pub?group=1553569&legend=1&locate=1&list=1&simpleadd=1&x=-122.178118&y=37.489615&z=5',
    'map',
    { group: '1553569', x: '-122.178118', y: '37.489615', z: '5' },
  ],
  [
    'https://zeemaps.com/pub?group=1148779',
    'map',
    { host: 'zeemaps.com', scheme: 'https', group: '1148779' },
  ],
  ['https://www.zeemaps.com/view?group=7122914', 'map', { group: '7122914' }],
  ['https://www.zeemaps.com/map?group=7122914', 'map', { group: '7122914' }],
  ['https://www.zeemaps.com/map/oirti?group=7025520', 'map', { group: '7025520' }],
  ['https://www.zeemaps.com/mobile?group=7122914', 'map', { group: '7122914' }],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://www.zeemaps.com/pub?legend=1&amp;group=3418648', 'map', { group: '3418648' }],
  ['https://www.zeemaps.com/PUB?group=3418648', 'map', { group: '3418648' }],
  ['https://www.zeemaps.com/pub/?group=3418648', 'map', { group: '3418648' }],
]

const refusedEmbedValues: Array<string> = [
  'https://www.zeemaps.com/',
  'https://www.zeemaps.com/pub',
  'https://www.zeemaps.com/pub?group=',
  'https://www.zeemaps.com/map/oirti',
  'https://www.zeemaps.com/pub/showOnly?c=red',
  'https://www.zeemaps.com/x/pub?group=3418648',
  'https://evil.test/pub?group=3418648',
  'https://www.zeemaps.com.evil.test/pub?group=3418648',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.zeemaps.com/view?group=4410859&x=-89.849631&y=44.059004&z=14',
    'https://www.zeemaps.com/pub?group=4410859&x=-89.849631&y=44.059004&z=14',
  ],
  [
    'https://zeemaps.com/map?group=180409&x=-89.849631&y=44.059004&z=14',
    'https://www.zeemaps.com/pub?group=180409&x=-89.849631&y=44.059004&z=14',
  ],
  [
    'http://www.zeemaps.com/pub?group=3418648&legend=1&nopdf=1&search=1&nomobile=1&locate=1&add=1',
    'https://www.zeemaps.com/pub?group=3418648',
  ],
  [
    'https://zeemaps.com/pub?group=4394196&x=-9.056849&y=53.269426&z=3',
    'https://www.zeemaps.com/pub?group=4394196&x=-9.056849&y=53.269426&z=3',
  ],
  ['https://www.zeemaps.com/map/oirti?group=7025520', 'https://www.zeemaps.com/pub?group=7025520'],
  ['https://www.zeemaps.com/mobile?group=7122914', 'https://www.zeemaps.com/pub?group=7122914'],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.zeemaps.com/pub?group=3418648&legend=1&x=1&y=2&z=3',
    'https://www.zeemaps.com/view?group=3418648&x=1&y=2&z=3',
  ],
]

describe('zeemaps', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(zeemaps, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(zeemaps.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(zeemaps, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(zeemaps.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(zeemaps, [value, key, params], true)
    })
  })
})
