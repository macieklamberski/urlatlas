import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { wikiloc } from './wikiloc.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://es.wikiloc.com/wikiloc/embedv2.do?id=291447648&elevation=off&images=off&maptype=T',
    'trail',
    { host: 'es.wikiloc.com', id: '291447648' },
  ],
  [
    'https://es.wikiloc.com/wikiloc/spatialArtifacts.do?event=view&id=47242410&measures=off&title=off&near=off&images=off&maptype=H',
    'trail',
    { scheme: 'https', host: 'es.wikiloc.com', id: '47242410' },
  ],
  [
    'http://es.wikiloc.com/wikiloc/view.do?id=3481214',
    'trail',
    { host: 'es.wikiloc.com', id: '3481214' },
  ],
  [
    'https://es.wikiloc.com/rutas-senderismo/penyagolosa-techo-de-castellon-291447648',
    'trail',
    { host: 'es.wikiloc.com', id: '291447648' },
  ],
  ['https://loc.wiki/t/47242410', 'trail', { id: '47242410' }],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://es.wikiloc.com/wikiloc/spatialartifacts.do?event=view&id=47242410',
    'trail',
    { scheme: 'https', host: 'es.wikiloc.com', id: '47242410' },
  ],
  [
    'https://es.wikiloc.com/wikiloc/embedv2.do/?id=291447648',
    'trail',
    { host: 'es.wikiloc.com', id: '291447648' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://es.wikiloc.com/wikiloc/embedv2.do',
  'https://es.wikiloc.com/wikiloc/embedv2.do?id=abc',
  'https://es.wikiloc.com/x/wikiloc/embedv2.do?id=291447648',
  'https://es.wikiloc.com/wikiloc/embedv2.do/extra?id=291447648',
  'http://es.wikiloc.com/wikiloc/badge.do?user=maria&num=5',
  'https://www.wikiloc.com/trails/offroading/united-states/california/ocotillo-wells',
  'https://www.wikiloc.com/trails/hiking',
  'https://evil.test/wikiloc/embedv2.do?id=291447648',
  'https://wikiloc.com.evil.test/wikiloc/embedv2.do?id=291447648',
  'https://examplewikiloc.com/wikiloc/embedv2.do?id=291447648',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.wikiloc.com/wikiloc/embedv2.do?id=242143097&elevation=off&images=off&maptype=H',
    'https://www.wikiloc.com/wikiloc/embedv2.do?id=242143097',
  ],
  [
    'http://ca.wikiloc.com/wikiloc/spatialArtifacts.do?event=view&id=1607129&measures=off&title=off&near=off&images=off&maptype=S',
    'https://ca.wikiloc.com/wikiloc/embedv2.do?id=1607129',
  ],
  [
    'http://es.wikiloc.com/wikiloc/view.do?id=3481214',
    'https://es.wikiloc.com/wikiloc/embedv2.do?id=3481214',
  ],
  [
    'https://es.wikiloc.com/rutas-senderismo/penyagolosa-techo-de-castellon-291447648',
    'https://es.wikiloc.com/wikiloc/embedv2.do?id=291447648',
  ],
  ['https://loc.wiki/t/47242410', 'https://www.wikiloc.com/wikiloc/embedv2.do?id=47242410'],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://es.wikiloc.com/wikiloc/embedv2.do?id=291447648&elevation=off&images=off&maptype=T',
    'https://es.wikiloc.com/wikiloc/view.do?id=291447648',
  ],
  ['https://loc.wiki/t/47242410', 'https://www.wikiloc.com/wikiloc/view.do?id=47242410'],
]

describe('wikiloc', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(wikiloc, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(wikiloc.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(wikiloc, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(wikiloc.getPageUrl(value)).toBe(expected)
  })

  it('should build the map on www for an id with no host', () => {
    const value = { id: '47242410' }
    const expected = 'https://www.wikiloc.com/wikiloc/embedv2.do?id=47242410'

    expect(wikiloc.buildUrl('trail', value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(wikiloc, [value, key, params], true)
    })
  })
})
