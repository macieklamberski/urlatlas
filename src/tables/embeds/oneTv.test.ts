import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { oneTv } from './oneTv.js'

const embedCases: Array<EmbedCase> = [
  ['https://www.1tv.ru/embed/80103:12', 'video', { id: '80103', type: '12' }],
  ['https://www.1tv.ru/embed/554646:11', 'video', { id: '554646', type: '11' }],
  ['https://www.1tv.ru/embed/147417:12?t=30', 'video', { id: '147417', type: '12', t: '30' }],
  ['http://www.1tv.ru/newsvideo/173017', 'video', { id: '173017' }],
  ['https://www.1tv.ru/i_newsvideo/281258', 'video', { id: '281258' }],
  ['http://www.1tv.ru/i_video/92965', 'video', { id: '92965' }],
  ['http://www.1tv.ru/promoovideo/56965', 'video', { id: '56965' }],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://1tv.ru/embed/34890:12', 'video', { id: '34890', type: '12' }],
]

const refusedEmbedValues: Array<string> = [
  'https://www.1tv.ru/embed/',
  'https://www.1tv.ru/embed/147417',
  'https://www.1tv.ru/embed/147417:12/extra',
  'https://www.1tv.ru/embeds/147417:12',
  'https://www.1tv.ru/x/embed/147417:12',
  'http://www.1tv.ru/oldnewsvideo/173017',
  'http://www.1tv.ru/addclick/',
  'https://evil.test/embed/147417:12',
  'https://www.1tv.ru.evil.test/embed/147417:12',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.1tv.ru/embed/147417:12?start=auto&t=30&utm_source=feed',
    'https://www.1tv.ru/embed/147417:12?t=30',
  ],
  ['https://www.1tv.ru/embed/56965:15', 'https://www.1tv.ru/embed/56965:15'],
  ['http://www.1tv.ru/newsvideo/173017', 'https://www.1tv.ru/embed/173017:1'],
  ['https://www.1tv.ru/i_newsvideo/281258', 'https://www.1tv.ru/embed/281258:17'],
  ['http://www.1tv.ru/i_video/92965', 'https://www.1tv.ru/embed/92965:15'],
  ['http://www.1tv.ru/promoovideo/56965', 'https://www.1tv.ru/embed/56965:15'],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://1tv.ru/embed/34890:12', 'https://www.1tv.ru/embed/34890:12'],
]

const variantMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.1tv.ru/i_newsvideo/123', 'https://www.1tv.ru/embed/123:17'],
  ['https://www.1tv.ru/i_video/123', 'https://www.1tv.ru/embed/123:15'],
]

describe('oneTv', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(oneTv, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(oneTv.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(oneTv, [value, expected], false)
  })

  it.each(variantMainUrlCases)('should build %s back through its variant', (value, expected) => {
    const read = oneTv.readUrl(value)
    const select = (row: NonNullable<typeof read>['row']) => row.variant === read?.row.variant

    expect(read && oneTv.buildUrl(read.key, read.values, { select })).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(oneTv, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(oneTv, [value, expected], true)
    })
  })
})
