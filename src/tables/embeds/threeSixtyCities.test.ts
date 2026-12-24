import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { threeSixtyCities } from './threeSixtyCities.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://www.360cities.net/embed_iframe/af-chapman-youth-hostel-ship-sweden',
    'panorama',
    { id: 'af-chapman-youth-hostel-ship-sweden' },
  ],
  [
    'http://www.360cities.net/embed_iframe/korea-sengnam-test',
    'panorama',
    { id: 'korea-sengnam-test' },
  ],
  [
    'https://www.360cities.net/image/af-chapman-youth-hostel-ship-sweden',
    'panorama',
    { id: 'af-chapman-youth-hostel-ship-sweden' },
  ],
  [
    'http://www.360cities.net/krpano/external_embed/little-hagia-sophia-istanbul.xml',
    'panorama',
    { id: 'little-hagia-sophia-istanbul' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://360cities.net/embed_iframe/af-chapman-youth-hostel-ship-sweden',
    'panorama',
    { id: 'af-chapman-youth-hostel-ship-sweden' },
  ],
  [
    'https://www.360cities.net/EMBED_IFRAME/af-chapman-youth-hostel-ship-sweden',
    'panorama',
    { id: 'af-chapman-youth-hostel-ship-sweden' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://www.360cities.net/x/embed_iframe/peterstrasse-hamburg',
  'https://www.360cities.net/embed_iframe/peterstrasse-hamburg/extra',
  'https://www.360cities.net/embed_iframe',
  'https://www.360cities.net/javascripts/krpano/krpano.swf',
  'https://www.360cities.net/x/krpano/external_embed/memleben-kloster-germany.xml',
  'https://www.360cities.net/krpano/external_embed/memleben-kloster-germany.xml/extra',
  'https://evil.test/embed_iframe/peterstrasse-hamburg',
  'https://www.360cities.net.evil.test/embed_iframe/peterstrasse-hamburg',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'http://www.360cities.net/embed_iframe/af-chapman-youth-hostel-ship-sweden',
    'https://www.360cities.net/embed_iframe/af-chapman-youth-hostel-ship-sweden',
  ],
  [
    'https://www.360cities.net/embed_iframe/korea-sengnam-test?autorotate=1',
    'https://www.360cities.net/embed_iframe/korea-sengnam-test',
  ],
  [
    'https://www.360cities.net/image/af-chapman-youth-hostel-ship-sweden',
    'https://www.360cities.net/embed_iframe/af-chapman-youth-hostel-ship-sweden',
  ],
  [
    'http://www.360cities.net/krpano/external_embed/little-hagia-sophia-istanbul.xml',
    'https://www.360cities.net/embed_iframe/little-hagia-sophia-istanbul',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'http://360cities.net/Image/af-chapman-youth-hostel-ship-sweden',
    'https://www.360cities.net/embed_iframe/af-chapman-youth-hostel-ship-sweden',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.360cities.net/embed_iframe/af-chapman-youth-hostel-ship-sweden',
    'https://www.360cities.net/image/af-chapman-youth-hostel-ship-sweden',
  ],
]

describe('threeSixtyCities', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(threeSixtyCities, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(threeSixtyCities.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(threeSixtyCities, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(threeSixtyCities.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(threeSixtyCities, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(threeSixtyCities, [value, expected], true)
    })
  })
})
