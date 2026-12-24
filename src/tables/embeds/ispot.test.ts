import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { ispot } from './ispot.js'

const embedCases: Array<EmbedCase> = [
  ['https://www.ispot.tv/share/IoLU', 'spot', { id: 'IoLU' }],
  ['https://www.ispot.tv/share/IOLU', 'spot', { id: 'IOLU' }],
  [
    'https://www.ispot.tv/ad/IoLU/2019-volvo-xc90-you-aria-t1',
    'spot',
    { id: 'IoLU', slug: '2019-volvo-xc90-you-aria-t1' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [['https://ispot.tv/share/IoLU', 'spot', { id: 'IoLU' }]]

const refusedEmbedValues: Array<string> = [
  'https://www.ispot.tv/share/',
  'https://www.ispot.tv/share/tZOF/',
  'https://www.ispot.tv/SHARE/IoLU',
  'https://www.ispot.tv/x/share/IoLU',
  'https://www.ispot.tv/share/IoLU/extra',
  'https://www.ispot.tv/ad/IoLU',
  'https://images-cdn.ispot.tv/ad/IoLU/default-large.jpg',
  'https://evil.test/share/IoLU',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.ispot.tv/share/7kkJ?autoplay=1&utm_source=feed', 'https://www.ispot.tv/share/7kkJ'],
  ['http://www.ispot.tv/share/7V5I', 'https://www.ispot.tv/share/7V5I'],
  ['https://www.ispot.tv/ad/IoLU/2019-volvo-xc90-you-aria-t1', 'https://www.ispot.tv/share/IoLU'],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://ispot.tv/share/IoLU', 'https://www.ispot.tv/share/IoLU'],
]

describe('ispot', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(ispot, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(ispot.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(ispot, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(ispot, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(ispot, [value, expected], true)
    })
  })
})
