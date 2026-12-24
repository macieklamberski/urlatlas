import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { asciinema } from './asciinema.js'

const embedCases: Array<EmbedCase> = [
  ['https://asciinema.org/a/14/iframe', 'recording', { id: '14' }],
  ['https://asciinema.org/a/14.js', 'recording', { scheme: 'https', id: '14' }],
  [
    'https://asciinema.org/a/BPHdyM6hxcqK0smZc4sq2MxOc',
    'recording',
    { id: 'BPHdyM6hxcqK0smZc4sq2MxOc' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://asciinema.org/a/14/iframe/', 'recording', { id: '14' }],
  ['https://www.asciinema.org/a/14/iframe', 'recording', { id: '14' }],
]

const refusedEmbedValues: Array<string> = [
  'https://asciinema.org/a/14/comments',
  'https://asciinema.org/a/14.json',
  'https://asciinema.org/x/a/14',
  'https://asciinema.org/a/x/a/abc123.js',
  'https://asciinema.org/a/..%2Fsettings.svg',
  'https://evil.test/a/14',
  'https://evil.test/a/abc123.js',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['http://asciinema.org/a/14/iframe', 'https://asciinema.org/a/14/iframe'],
  ['https://asciinema.org/a/14.js?autoplay=1', 'https://asciinema.org/a/14/iframe'],
  [
    'https://asciinema.org/a/oKB78YxZxggoyl2ruKPJcY1zO.svg',
    'https://asciinema.org/a/oKB78YxZxggoyl2ruKPJcY1zO/iframe',
  ],
  ['https://asciinema.org/a/14.png', 'https://asciinema.org/a/14/iframe'],
  [
    'https://asciinema.org/a/RfVtJfuoplCMZd50vESXbOAFR',
    'https://asciinema.org/a/RfVtJfuoplCMZd50vESXbOAFR/iframe',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://asciinema.org/A/14/IFRAME', 'https://asciinema.org/a/14/iframe'],
  ['https://www.asciinema.org/a/14', 'https://asciinema.org/a/14/iframe'],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  ['https://asciinema.org/a/14/iframe', 'https://asciinema.org/a/14'],
]

describe('asciinema', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(asciinema, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(asciinema.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(asciinema, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(asciinema.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(asciinema, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(asciinema, [value, expected], true)
    })
  })
})
