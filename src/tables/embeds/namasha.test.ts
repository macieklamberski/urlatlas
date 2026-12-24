import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { namasha } from './namasha.js'

const embedCases: Array<EmbedCase> = [
  ['https://www.namasha.com/embed/TR5Otj9Q', 'video', { id: 'TR5Otj9Q' }],
  ['https://www.namasha.com/embed/TR5Otj9Q?t=30', 'video', { id: 'TR5Otj9Q', t: '30' }],
  ['https://www.namasha.com/v/TR5Otj9Q', 'video', { id: 'TR5Otj9Q' }],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://namasha.com/embed/eP9x4n68', 'video', { id: 'eP9x4n68' }],
  ['https://www.namasha.com/EMBED/TR5Otj9Q/', 'video', { id: 'TR5Otj9Q' }],
  ['https://www.namasha.com/V/TR5Otj9Q', 'video', { id: 'TR5Otj9Q' }],
  ['https://www.namasha.com/v/TR5Otj9Q/', 'video', { id: 'TR5Otj9Q' }],
]

const refusedEmbedValues: Array<string> = [
  'https://www.namasha.com/embed/',
  'https://www.namasha.com/embed/TR5Otj9Q/extra',
  'https://www.namasha.com/x/embed/TR5Otj9Q',
  'https://s15.namasha.com/videos/7246593438.mp4',
  'https://evil.test/embed/TR5Otj9Q',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.namasha.com/embed/TR5Otj9Q?t=30&autoplay=true&utm_source=feed',
    'https://www.namasha.com/embed/TR5Otj9Q?t=30',
  ],
  ['https://www.namasha.com/v/TR5Otj9Q', 'https://www.namasha.com/embed/TR5Otj9Q'],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['http://namasha.com/embed/eP9x4n68', 'https://www.namasha.com/embed/eP9x4n68'],
  ['https://www.namasha.com/EMBED/TR5Otj9Q/', 'https://www.namasha.com/embed/TR5Otj9Q'],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.namasha.com/embed/TR5Otj9Q?t=30', 'https://www.namasha.com/v/TR5Otj9Q'],
  ['https://www.namasha.com/v/TR5Otj9Q', 'https://www.namasha.com/v/TR5Otj9Q'],
]

describe('namasha', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(namasha, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(namasha.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(namasha, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(namasha.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(namasha, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(namasha, [value, expected], true)
    })
  })
})
