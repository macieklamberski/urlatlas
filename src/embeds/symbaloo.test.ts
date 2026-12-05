import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { symbaloo } from './symbaloo.js'

const playerCases: Array<PlayerCase> = [
  ['https://www.symbaloo.com/embed/tic-tacbasicos-edu', 'webmix', { slug: 'tic-tacbasicos-edu' }],
  [
    'http://edu.symbaloo.com/embed/%D0%BC%D0%BE%D0%B8%D0%B7%D0%B0%D0%BA%D0%BB%D0%B0%D0%B4%D0%BA%D0%B89',
    'webmix',
    { scheme: 'http', host: 'edu.symbaloo.com', slug: 'моизакладки9' },
  ],
  [
    'https://www.symbaloo.com/mix/tic-tacbasicos-edu',
    'webmix',
    { scheme: 'https', host: 'www.symbaloo.com', slug: 'tic-tacbasicos-edu' },
  ],
  ['https://www.symbaloo.com/embed/shared', 'webmix', { slug: 'shared' }],
  [
    'https://www.symbaloo.com/embed/shared/AAAAAtohsPUAA41_HDPALA==',
    'shared',
    { token: 'AAAAAtohsPUAA41_HDPALA==' },
  ],
  [
    'https://www.symbaloo.com/shared/AAAAAtohsPUAA41_HDPALA==',
    'shared',
    { scheme: 'https', host: 'www.symbaloo.com', token: 'AAAAAtohsPUAA41_HDPALA==' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://symbaloo.com/embed/tic-tacbasicos-edu', 'webmix', { slug: 'tic-tacbasicos-edu' }],
  ['https://www.symbaloo.com/EMBED/tic-tacbasicos-edu', 'webmix', { slug: 'tic-tacbasicos-edu' }],
  ['https://www.symbaloo.com/embed/tic-tacbasicos-edu/', 'webmix', { slug: 'tic-tacbasicos-edu' }],
  [
    'https://www.symbaloo.com/embed/SHARED/AAAAAtohsPUAA41_HDPALA==',
    'shared',
    { token: 'AAAAAtohsPUAA41_HDPALA==' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://www.symbaloo.com/embed',
  'https://www.symbaloo.com/embed/tic-tacbasicos-edu/extra',
  'https://www.symbaloo.com/embed/shared/AAAAAtohsPUAA41_HDPALA==/extra',
  'https://www.symbaloo.com/x/embed/tic-tacbasicos-edu',
  'https://www.symbaloo.com/x/tic-tacbasicos-edu',
  'https://blog.symbaloo.com/embed/tic-tacbasicos-edu',
  'https://cdn01.symbaloo.com/static/img/fb/fb_icon_symbaloo.png',
  'https://symbaloo.com.evil.test/embed/tic-tacbasicos-edu',
  'https://evil.test/embed/tic-tacbasicos-edu',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.symbaloo.com/embed/tic-tacbasicos-edu?bgcolor=%23ff0000&utm_source=feed',
    'https://www.symbaloo.com/embed/tic-tacbasicos-edu',
  ],
  [
    'https://www.symbaloo.com/embed/TIC-TACBASICOS-EDU',
    'https://www.symbaloo.com/embed/TIC-TACBASICOS-EDU',
  ],
  [
    'http://edu.symbaloo.com/embed/%D0%BC%D0%BE%D0%B8%D0%B7%D0%B0%D0%BA%D0%BB%D0%B0%D0%B4%D0%BA%D0%B89',
    'https://www.symbaloo.com/embed/%D0%BC%D0%BE%D0%B8%D0%B7%D0%B0%D0%BA%D0%BB%D0%B0%D0%B4%D0%BA%D0%B89',
  ],
  [
    'https://www.symbaloo.com/mix/tic-tacbasicos-edu',
    'https://www.symbaloo.com/embed/tic-tacbasicos-edu',
  ],
  [
    'http://www.symbaloo.com/embed/shared/AAAAAtohsPUAA41_HDPALA==',
    'https://www.symbaloo.com/embed/shared/AAAAAtohsPUAA41_HDPALA==',
  ],
  [
    'https://www.symbaloo.com/shared/AAAAAtohsPUAA41_HDPALA==',
    'https://www.symbaloo.com/embed/shared/AAAAAtohsPUAA41_HDPALA==',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.symbaloo.com/EMBED/tic-tacbasicos-edu/',
    'https://www.symbaloo.com/embed/tic-tacbasicos-edu',
  ],
  [
    'https://symbaloo.com/Mix/tic-tacbasicos-edu',
    'https://www.symbaloo.com/embed/tic-tacbasicos-edu',
  ],
]

describe('symbaloo', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(symbaloo, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(symbaloo.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(symbaloo, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(symbaloo, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(symbaloo, [value, expected], true)
    })
  })
})
