import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { radioradicale } from './radioradicale.js'

const playerCases: Array<PlayerCase> = [
  ['https://www.radioradicale.it/scheda/542812/iframe', 'recording', { id: '542812' }],
  [
    'https://www.radioradicale.it/scheda/638609/iframe?f=1&i=251937&p=0&s=120&t=600',
    'recording',
    { id: '638609', f: '1', i: '251937', p: '0', s: '120', t: '600' },
  ],
  [
    'https://www.radioradicale.it/scheda/542812/processo-a-carico-di-pino-maniaci-per-estorsione/iframe',
    'recording',
    {
      scheme: 'https',
      host: 'www.radioradicale.it',
      id: '542812',
      slug: 'processo-a-carico-di-pino-maniaci-per-estorsione',
    },
  ],
  [
    'https://www.radioradicale.it/scheda/542812/processo-a-carico-di-pino-maniaci-per-estorsione',
    'recording',
    {
      scheme: 'https',
      host: 'www.radioradicale.it',
      id: '542812',
      slug: 'processo-a-carico-di-pino-maniaci-per-estorsione',
    },
  ],
  [
    'https://www.radioradicale.it/scheda/542812',
    'recording',
    { scheme: 'https', host: 'www.radioradicale.it', id: '542812' },
  ],
  [
    'http://www.radioradicale.it/scheda/embedcfg/401265/2838705',
    'recording',
    { scheme: 'http', host: 'www.radioradicale.it', id: '401265', clip: '2838705' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://radioradicale.it/scheda/761070/iframe', 'recording', { id: '761070' }],
  ['https://www.radioradicale.it/SCHEDA/542812/IFRAME', 'recording', { id: '542812' }],
  ['https://www.radioradicale.it/scheda/542812/iframe/', 'recording', { id: '542812' }],
]

const refusedPlayerValues: Array<string> = [
  'https://www.radioradicale.it/x/scheda/542812/iframe',
  'https://www.radioradicale.it/video/542812/iframe',
  'https://www.radioradicale.it/scheda/542812/iframe/extra',
  'http://www.radioradicale.it/swf/fp/flowplayer-3.2.7.swf?30207f&config=http://www.radioradicale.it/scheda/embedcfg/401265/2838705',
  'https://evil.test/scheda/542812/iframe',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.radioradicale.it/scheda/523655/iframe?s=120&a=1&m=1&utm_source=feed',
    'https://www.radioradicale.it/scheda/523655/iframe?s=120',
  ],
  [
    'https://www.radioradicale.it/scheda/638609/iframe?d=2021-06-10&o=10:30&s=120',
    'https://www.radioradicale.it/scheda/638609/iframe?s=120',
  ],
  [
    'https://www.radioradicale.it/scheda/542812/processo-a-carico-di-pino-maniaci-per-estorsione/iframe?s=120',
    'https://www.radioradicale.it/scheda/542812/iframe?s=120',
  ],
  [
    'http://www.radioradicale.it/scheda/embedcfg/401265/2838705',
    'https://www.radioradicale.it/scheda/401265/iframe',
  ],
  [
    'https://www.radioradicale.it/scheda/542812',
    'https://www.radioradicale.it/scheda/542812/iframe',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://radioradicale.it/scheda/761070/iframe',
    'https://www.radioradicale.it/scheda/761070/iframe',
  ],
  [
    'https://www.radioradicale.it/scheda/542812/processo-a-carico-di-pino-maniaci-per-estorsione/iframe/',
    'https://www.radioradicale.it/scheda/542812/iframe',
  ],
]

describe('radioradicale', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(radioradicale, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(radioradicale.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(radioradicale, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(radioradicale, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(radioradicale, [value, expected], true)
    })
  })
})
