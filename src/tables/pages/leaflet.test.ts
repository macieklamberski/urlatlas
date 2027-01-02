import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { leaflet } from './leaflet.js'

const pageCases: Array<PageCase> = [
  ['https://lab.leaflet.pub/', 'publication', { host: 'lab.leaflet.pub' }],
  ['https://lab.leaflet.pub/rss', 'publication', { host: 'lab.leaflet.pub' }],
  ['https://lab.leaflet.pub/3mbqyqjnrjs2y', 'publication', { host: 'lab.leaflet.pub' }],
  [
    'https://leaflet.pub/lish/did:plc:btxrwcaeyodrap5mnjw2fvmz/3lppk75kw7k26',
    'publication',
    { did: 'did:plc:btxrwcaeyodrap5mnjw2fvmz', publicationId: '3lppk75kw7k26' },
  ],
  [
    'https://leaflet.pub/lish/did:plc:btxrwcaeyodrap5mnjw2fvmz/3lppk75kw7k26/atom',
    'publication',
    { did: 'did:plc:btxrwcaeyodrap5mnjw2fvmz', publicationId: '3lppk75kw7k26' },
  ],
  [
    'https://leaflet.pub/lish/did:plc:btxrwcaeyodrap5mnjw2fvmz/3lppk75kw7k26/3mbqyqjnrjs2y',
    'publication',
    { did: 'did:plc:btxrwcaeyodrap5mnjw2fvmz', publicationId: '3lppk75kw7k26' },
  ],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://lab.leaflet.pub/rss', 'https://lab.leaflet.pub/'],
  ['https://lab.leaflet.pub/3mbqyqjnrjs2y', 'https://lab.leaflet.pub/'],
  [
    'https://leaflet.pub/lish/did:plc:btxrwcaeyodrap5mnjw2fvmz/3lppk75kw7k26/atom',
    'https://leaflet.pub/lish/did:plc:btxrwcaeyodrap5mnjw2fvmz/3lppk75kw7k26',
  ],
]

describe('leaflet', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(leaflet, [value, key, params], false)
  })

  it('should return undefined for the apex', () => {
    const value = 'https://leaflet.pub/'

    expect(leaflet.readUrl(value)).toBeUndefined()
  })

  it('should return undefined for a link to a record by its AT URI', () => {
    const value =
      'https://leaflet.pub/lish/uri/at%3A%2F%2Fdid%3Aplc%3Abtxrwcaeyodrap5mnjw2fvmz%2Fsite.standard.publication%2F3lppk75kw7k26'

    expect(leaflet.readUrl(value)).toBeUndefined()
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(leaflet.getMainUrl(value)).toBe(expected)
  })
})
