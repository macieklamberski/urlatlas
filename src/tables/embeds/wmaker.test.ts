import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { wmaker } from './wmaker.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://www.example.com/embed/1485/?title=1&auteur=1&embed=true&share=true&playlist=true&subscribe=true&fromWm=1&preload=auto&',
    'video',
    { host: 'www.example.com', id: '1485' },
  ],
  ['https://www.example.org/embed/4183/', 'video', { host: 'www.example.org', id: '4183' }],
  [
    'https://www.example.com/Halte-au-Hollande-bashing-_a1485.html',
    'video',
    { scheme: 'https', host: 'www.example.com', path: 'Halte-au-Hollande-bashing-', id: '1485' },
  ],
  [
    'https://www.example.org/section/Me-and-My-Captain_a391.html',
    'video',
    { scheme: 'https', host: 'www.example.org', path: 'section/Me-and-My-Captain', id: '391' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://www.example.org/embed/391', 'video', { host: 'www.example.org', id: '391' }],
]

const refusedEmbedValues: Array<string> = [
  'https://www.example.org/embed/',
  'https://www.example.org/embed/abc/',
  'https://www.example.org/section/Me-and-My-Captain_aabc.html',
  'https://www.example.org/section/Me-and-My-Captain.html',
]

// A table on no hosts writes no main URL for a URL on any host, so the player is built from what
// the URL reads.
const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.example.com/embed/1485/?title=1&auteur=1&embed=true&share=true&playlist=true&subscribe=true&fromWm=1&preload=auto&',
    'https://www.example.com/embed/1485/',
  ],
  [
    'https://www.example.org/Soiree-debat-Softway-Medical_a4183.html?xtor=RSS-1',
    'https://www.example.org/embed/4183/',
  ],
  [
    'http://www.example.org/section/Me-and-My-Captain_a391.html',
    'https://www.example.org/embed/391/',
  ],
]

describe('wmaker', () => {
  const options = { isAnyHost: true }

  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(wmaker, [value, key, params], false, options)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(wmaker.readUrl(value, options)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should build %s as its embed', (value, expected) => {
    const read = wmaker.readUrl(value, options)

    expect(read && wmaker.buildUrl(read.key, read.values)).toBe(expected)
  })

  it('should not read an embed off any host', () => {
    const value = 'https://www.example.com/embed/1485/'

    expect(wmaker.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(wmaker, [value, key, params], true, options)
    })
  })
})
