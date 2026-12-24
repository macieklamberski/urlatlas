import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { zencastr } from './zencastr.js'

const embedCases: Array<EmbedCase> = [
  ['https://zencastr.com/embed/cK98nMcr', 'episode', { episodeId: 'cK98nMcr' }],
  [
    'https://zen.ai/embed/6nm7PLty',
    'episode',
    { scheme: 'https', host: 'zen.ai', episodeId: '6nm7PLty' },
  ],
  [
    'https://zencastr.com/z/cK98nMcr',
    'episode',
    { scheme: 'https', host: 'zencastr.com', episodeId: 'cK98nMcr' },
  ],
  ['https://zencastr.com/embed/0C_Xr4ma', 'episode', { episodeId: '0C_Xr4ma' }],
  ['https://zencastr.com/embed/cK98nMcr9', 'episode', { episodeId: 'cK98nMcr9' }],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://zencastr.com/embed/cK98nMcr/', 'episode', { episodeId: 'cK98nMcr' }],
  [
    'https://www.zen.ai/embed/6nm7PLty',
    'episode',
    { scheme: 'https', host: 'zen.ai', episodeId: '6nm7PLty' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://zencastr.com/pricing',
  'https://zencastr.com/embed',
  'https://zen.ai/engineeringourfuture',
  'https://zencastr.com/embed/cK98nMcr/transcript',
  'https://evil.test/embed/cK98nMcr',
  'https://zencastr.com.evil.test/embed/cK98nMcr',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://zen.ai/embed/6nm7PLty', 'https://zencastr.com/embed/6nm7PLty'],
  ['https://zencastr.com/z/cK98nMcr', 'https://zencastr.com/embed/cK98nMcr'],
  ['http://zencastr.com/embed/cK98nMcr?t=30', 'https://zencastr.com/embed/cK98nMcr'],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.zencastr.com/z/cK98nMcr/', 'https://zencastr.com/embed/cK98nMcr'],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  ['https://zencastr.com/embed/cK98nMcr', 'https://zencastr.com/z/cK98nMcr'],
]

describe('zencastr', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(zencastr, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(zencastr.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(zencastr, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(zencastr.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(zencastr, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(zencastr, [value, expected], true)
    })
  })
})
