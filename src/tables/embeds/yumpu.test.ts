import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { yumpu } from './yumpu.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://www.yumpu.com/de/embed/view/z4xYaRXnsDqwc2GE',
    'document',
    { locale: 'de', hash: 'z4xYaRXnsDqwc2GE' },
  ],
  [
    'https://www.yumpu.com/DE/embed/view/z4xYaRXnsDqwc2GE',
    'document',
    { locale: 'DE', hash: 'z4xYaRXnsDqwc2GE' },
  ],
  [
    'https://www.yumpu.com/es/document/embed/HItJxtpSy3tdyhFd',
    'document',
    { locale: 'es', hash: 'HItJxtpSy3tdyhFd' },
  ],
  ['https://www.yumpu.com/embed/view/z4xYaRXnsDqwc2GE', 'document', { hash: 'z4xYaRXnsDqwc2GE' }],
  [
    'https://www.yumpu.com/xx/embed/view/GEXswBSbanNIvo62',
    'document',
    { locale: 'xx', hash: 'GEXswBSbanNIvo62' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://yumpu.com/de/embed/view/z4xYaRXnsDqwc2GE/',
    'document',
    { locale: 'de', hash: 'z4xYaRXnsDqwc2GE' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://www.yumpu.com/de/embed/view/',
  'https://www.yumpu.com/de/embed/other/z4xYaRXnsDqwc2GE',
  'https://www.yumpu.com/de/document/view/71235096/sukultur-2026',
  'https://www.yumpu.com/de/user/sukultur',
  'https://players.yumpu.com/de/embed/view/z4xYaRXnsDqwc2GE',
  'https://www.yumpu.com.evil.test/de/embed/view/z4xYaRXnsDqwc2GE',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.yumpu.com/de/embed/view/z4xYaRXnsDqwc2GE?utm_source=newsletter',
    'https://www.yumpu.com/de/embed/view/z4xYaRXnsDqwc2GE',
  ],
  [
    'https://www.yumpu.com/es/document/embed/HItJxtpSy3tdyhFd',
    'https://www.yumpu.com/es/embed/view/HItJxtpSy3tdyhFd',
  ],
  [
    'https://www.yumpu.com/embed/view/z4xYaRXnsDqwc2GE',
    'https://www.yumpu.com/en/embed/view/z4xYaRXnsDqwc2GE',
  ],
  [
    'https://www.yumpu.com/xx/embed/view/GEXswBSbanNIvo62',
    'https://www.yumpu.com/xx/embed/view/GEXswBSbanNIvo62',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'http://yumpu.com/fr/embed/view/z4xYaRXnsDqwc2GE',
    'https://www.yumpu.com/fr/embed/view/z4xYaRXnsDqwc2GE',
  ],
]

const builtMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.yumpu.com/de/embed/view/z4xYaRXnsDqwc2GE',
    'https://www.yumpu.com/de/embed/view/z4xYaRXnsDqwc2GE',
  ],
]

describe('yumpu', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(yumpu, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(yumpu.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(yumpu, [value, expected], false)
  })

  it.each(builtMainUrlCases)('should build %s back from its values', (value, expected) => {
    const read = yumpu.readUrl(value)

    expect(read && yumpu.buildUrl(read.key, read.values)).toBe(expected)
  })

  it('should build a document without its locale', () => {
    expect(yumpu.buildUrl('document', { hash: 'z4xYaRXnsDqwc2GE' })).toBe(
      'https://www.yumpu.com/en/embed/view/z4xYaRXnsDqwc2GE',
    )
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(yumpu, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(yumpu, [value, expected], true)
    })
  })
})
