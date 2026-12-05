import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { threeSixtyCities } from './threeSixtyCities.js'

const playerCases: Array<PlayerCase> = [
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

const edgePlayerCases: Array<PlayerCase> = [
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

const refusedPlayerValues: Array<string> = [
  'https://www.360cities.net/x/embed_iframe/peterstrasse-hamburg',
  'https://www.360cities.net/embed_iframe/peterstrasse-hamburg/extra',
  'https://www.360cities.net/embed_iframe',
  'https://www.360cities.net/javascripts/krpano/krpano.swf',
  'https://www.360cities.net/x/krpano/external_embed/memleben-kloster-germany.xml',
  'https://www.360cities.net/krpano/external_embed/memleben-kloster-germany.xml/extra',
  'https://evil.test/embed_iframe/peterstrasse-hamburg',
  'https://www.360cities.net.evil.test/embed_iframe/peterstrasse-hamburg',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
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

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'http://360cities.net/Image/af-chapman-youth-hostel-ship-sweden',
    'https://www.360cities.net/embed_iframe/af-chapman-youth-hostel-ship-sweden',
  ],
]

describe('threeSixtyCities', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(threeSixtyCities, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(threeSixtyCities.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(threeSixtyCities, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(threeSixtyCities, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(threeSixtyCities, [value, expected], true)
    })
  })
})
