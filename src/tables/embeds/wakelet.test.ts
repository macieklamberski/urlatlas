import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { wakelet } from './wakelet.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://embed.wakelet.com/wakes/NrquVwf7yTprpa6g_e3Dw/list',
    'collection',
    { wakeId: 'NrquVwf7yTprpa6g_e3Dw' },
  ],
  [
    'https://embed.wakelet.com/wakes/2fw7jVdgjW0VbgzjNr3Hf/grid',
    'collection',
    { wakeId: '2fw7jVdgjW0VbgzjNr3Hf', layout: 'grid' },
  ],
  [
    'https://embed.wakelet.com/wakes/6edc7e7a-dca5-4d23-8871-f0847f5cea1e/list?border=1',
    'collection',
    { wakeId: '6edc7e7a-dca5-4d23-8871-f0847f5cea1e' },
  ],
  [
    'https://embed.wakelet.com/wakes/NrquVwf7yTprpa6g_e3Dw',
    'collection',
    { wakeId: 'NrquVwf7yTprpa6g_e3Dw' },
  ],
  [
    'https://wakelet.com/wake/NrquVwf7yTprpa6g_e3Dw',
    'collection',
    { wakeId: 'NrquVwf7yTprpa6g_e3Dw' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://www.wakelet.com/wake/NrquVwf7yTprpa6g_e3Dw',
    'collection',
    { wakeId: 'NrquVwf7yTprpa6g_e3Dw' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://embed.wakelet.com/x/wakes/NrquVwf7yTprpa6g_e3Dw/list',
  'https://embed.wakelet.com/wakes/NrquVwf7yTprpa6g_e3Dw/list/extra',
  'https://embed.wakelet.com/wakes/NrquVwf7yTprpa6g_e3Dw/list/',
  'https://embed.wakelet.com/zines/NrquVwf7yTprpa6g_e3Dw/list',
  'https://embed.wakelet.com/WAKES/NrquVwf7yTprpa6g_e3Dw/list',
  'https://embed-assets.wakelet.com/wakelet-embed.js',
  'https://evil.test/wakes/NrquVwf7yTprpa6g_e3Dw/list',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://embed.wakelet.com/wakes/NrquVwf7yTprpa6g_e3Dw/list?border=1',
    'https://embed.wakelet.com/wakes/NrquVwf7yTprpa6g_e3Dw/list',
  ],
  [
    'https://embed.wakelet.com/wakes/2fw7jVdgjW0VbgzjNr3Hf/grid',
    'https://embed.wakelet.com/wakes/2fw7jVdgjW0VbgzjNr3Hf/list',
  ],
  [
    'https://embed.wakelet.com/wakes/NrquVwf7yTprpa6g_e3Dw',
    'https://embed.wakelet.com/wakes/NrquVwf7yTprpa6g_e3Dw/list',
  ],
  [
    'https://wakelet.com/wake/NrquVwf7yTprpa6g_e3Dw',
    'https://embed.wakelet.com/wakes/NrquVwf7yTprpa6g_e3Dw/list',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://embed.wakelet.com/wakes/NrquVwf7yTprpa6g_e3Dw/list',
    'https://wakelet.com/wake/NrquVwf7yTprpa6g_e3Dw',
  ],
]

describe('wakelet', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(wakelet, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(wakelet.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(wakelet, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(wakelet.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(wakelet, [value, key, params], true)
    })
  })
})
