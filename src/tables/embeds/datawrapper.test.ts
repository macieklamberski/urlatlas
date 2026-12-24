import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { datawrapper } from './datawrapper.js'

const embedCases: Array<EmbedCase> = [
  ['https://datawrapper.dwcdn.net/8sk4Y/3/', 'chart', { id: '8sk4Y', version: '3' }],
  ['https://datawrapper.dwcdn.net/8sk4Y/', 'chart', { id: '8sk4Y' }],
  ['https://datawrapper.dwcdn.net/5AYa4/embed.js', 'chart', { id: '5AYa4' }],
  ['https://datawrapper.dwcdn.net/8sk4Y/full.png', 'chart', { id: '8sk4Y' }],
  ['https://www.datawrapper.de/_/8sk4Y/', 'chart', { id: '8sk4Y' }],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://datawrapper.dwcdn.net/8sk4Y', 'chart', { id: '8sk4Y' }],
  ['https://datawrapper.dwcdn.net/b0fHe/1', 'chart', { id: 'b0fHe', version: '1' }],
  ['https://datawrapper.de/_/8sk4Y', 'chart', { id: '8sk4Y' }],
]

const refusedEmbedValues: Array<string> = [
  'https://datawrapper.dwcdn.net/',
  'https://datawrapper.dwcdn.net/8sk4Y/latest/',
  'https://datawrapper.dwcdn.net/8sk4Y/3/full.png',
  'https://evil.test/8sk4Y/3/',
  'https://www.datawrapper.de/charts/8sk4Y/',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://datawrapper.dwcdn.net/8sk4Y/3/?abcd=1', 'https://datawrapper.dwcdn.net/8sk4Y/3/'],
  ['https://datawrapper.dwcdn.net/8sk4Y/full.png', 'https://datawrapper.dwcdn.net/8sk4Y/'],
  ['https://datawrapper.dwcdn.net/5AYa4/embed.js', 'https://datawrapper.dwcdn.net/5AYa4/'],
  [
    'https://datawrapper.dwcdn.net/AbCdE/2/#?secret=tok3n',
    'https://datawrapper.dwcdn.net/AbCdE/2/#?secret=tok3n',
  ],
  ['https://www.datawrapper.de/_/8sk4Y/', 'https://datawrapper.dwcdn.net/8sk4Y/'],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://datawrapper.dwcdn.net/8sk4Y', 'https://datawrapper.dwcdn.net/8sk4Y/'],
]

const variantMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://datawrapper.dwcdn.net/8sk4Y/3/', 'https://datawrapper.dwcdn.net/8sk4Y/3/'],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  ['https://datawrapper.dwcdn.net/8sk4Y/', 'https://www.datawrapper.de/_/8sk4Y/'],
  ['https://datawrapper.dwcdn.net/8sk4Y/3/', 'https://www.datawrapper.de/_/8sk4Y/'],
]

describe('datawrapper', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(datawrapper, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(datawrapper.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(datawrapper, [value, expected], false)
  })

  it.each(variantMainUrlCases)('should build %s back through its variant', (value, expected) => {
    const read = datawrapper.readUrl(value)
    const select = (row: NonNullable<typeof read>['row']) => row.variant === read?.row.variant

    expect(read && datawrapper.buildUrl(read.key, read.values, { select })).toBe(expected)
  })

  it('should build the latest chart by default', () => {
    expect(datawrapper.buildUrl('chart', { id: '8sk4Y', version: '3' })).toBe(
      'https://datawrapper.dwcdn.net/8sk4Y/',
    )
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(datawrapper.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(datawrapper, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(datawrapper, [value, expected], true)
    })
  })
})
