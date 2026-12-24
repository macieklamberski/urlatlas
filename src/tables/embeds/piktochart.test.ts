import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { piktochart } from './piktochart.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://create.piktochart.com/embed/30289406-new-piktochart-copy',
    'infographic',
    { uid: '30289406-new-piktochart-copy' },
  ],
  [
    'https://create.piktochart.com/embed/41b63792605e-energy-survey',
    'infographic',
    { uid: '41b63792605e-energy-survey' },
  ],
  [
    'https://create.piktochart.com/embed/30289406-NEW-PIKTOCHART-COPY',
    'infographic',
    { uid: '30289406-NEW-PIKTOCHART-COPY' },
  ],
  [
    'https://magic.piktochart.com/embed/22324966-santos-imperiet',
    'infographic',
    { uid: '22324966-santos-imperiet' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://create.piktochart.com/embed/30289406-new-piktochart-copy/',
    'infographic',
    { uid: '30289406-new-piktochart-copy' },
  ],
  [
    'https://create.piktochart.com/EMBED/30289406-new-piktochart-copy',
    'infographic',
    { uid: '30289406-new-piktochart-copy' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://create.piktochart.com/embed/',
  'https://create.piktochart.com/embed/30289406-new-piktochart-copy/extra',
  'https://create.piktochart.com/embedz/30289406-new-piktochart-copy',
  'https://create.piktochart.com/x/embed/30289406-new-piktochart-copy',
  'https://create.piktochart.com/loading.gif',
  'https://evil.test/embed/30289406-new-piktochart-copy',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://create.piktochart.com/embed/30289406-new-piktochart-copy?utm_source=newsletter',
    'https://create.piktochart.com/embed/30289406-new-piktochart-copy',
  ],
  [
    'https://magic.piktochart.com/embed/22263200-media',
    'https://create.piktochart.com/embed/22263200-media',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://create.piktochart.com/embed/30289406-new-piktochart-copy/',
    'https://create.piktochart.com/embed/30289406-new-piktochart-copy',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://create.piktochart.com/embed/30289406-new-piktochart-copy',
    'https://create.piktochart.com/output/30289406-new-piktochart-copy',
  ],
]

describe('piktochart', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(piktochart, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(piktochart.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(piktochart, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(piktochart.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(piktochart, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(piktochart, [value, expected], true)
    })
  })
})
