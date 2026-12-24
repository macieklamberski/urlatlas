import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { brid } from './brid.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://services.brid.tv/services/iframe/video/755958/26602',
    'video',
    { id: '755958', player: '26602' },
  ],
  [
    'https://services.brid.tv/services/iframe/video/820211/23442',
    'video',
    { id: '820211', player: '23442' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://services.brid.tv/services/iframe/video/755958/26602/',
    'video',
    { id: '755958', player: '26602' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://services.brid.tv/services/iframe/video/755958',
  'https://services.brid.tv/player/build/brid.min.js',
  'https://evil.test/services/iframe/video/755958/26602',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'http://services.brid.tv/services/iframe/video/755940/26602',
    'https://services.brid.tv/services/iframe/video/755940/26602',
  ],
  [
    'https://services.brid.tv/services/iframe/video/755958/26602?autoplay=1',
    'https://services.brid.tv/services/iframe/video/755958/26602',
  ],
  [
    'https://services.brid.tv/services/iframe/video/755958%2Fx/26602',
    'https://services.brid.tv/services/iframe/video/755958%2Fx/26602',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://services.brid.tv/SERVICES/IFRAME/VIDEO/755958/26602',
    'https://services.brid.tv/services/iframe/video/755958/26602',
  ],
]

describe('brid', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(brid, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(brid.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(brid, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(brid, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(brid, [value, expected], true)
    })
  })
})
