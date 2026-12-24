import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { patronite } from './patronite.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://patronite.pl/widget/strajk/114344/small/light/colorful',
    'widget',
    { slug: 'strajk', id: '114344' },
  ],
  [
    'https://patronite.pl/widget/strajk/114344/small/FF3E3E/FEFFF8',
    'widget',
    { slug: 'strajk', id: '114344', size: 'small', foreground: 'FF3E3E', background: 'FEFFF8' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://patronite.pl/widget/strajk/114344/small/light/colorful/',
    'widget',
    { slug: 'strajk', id: '114344' },
  ],
  [
    'https://www.patronite.pl/widget/strajk/114344/small/light/colorful',
    'widget',
    { slug: 'strajk', id: '114344' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://patronite.pl/kategoria/34/podcast',
  'https://patronite.pl/widget/strajk',
  'https://patronite.pl/strajk',
  'https://evil.test/widget/strajk/114344/small/FF3E3E/FEFFF8',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://patronite.pl/widget/strajk/114344/small/FF3E3E/FEFFF8',
    'https://patronite.pl/widget/strajk/114344/small/light/colorful',
  ],
  [
    'https://patronite.pl/widget/czlowiekplus/667937/small/light/colorful?description=Dzi%C4%99kuj%C4%99%20za%20Twoje%20wsparcie!',
    'https://patronite.pl/widget/czlowiekplus/667937/small/light/colorful',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.patronite.pl/widget/strajk/114344/small/FF3E3E/FEFFF8/',
    'https://patronite.pl/widget/strajk/114344/small/light/colorful',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  ['https://patronite.pl/widget/strajk/114344/small/light/colorful', 'https://patronite.pl/strajk'],
]

describe('patronite', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(patronite, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(patronite.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(patronite, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(patronite.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(patronite, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(patronite, [value, expected], true)
    })
  })
})
