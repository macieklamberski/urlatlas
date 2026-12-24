import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { symbaloo } from './symbaloo.js'

const embedCases: Array<EmbedCase> = [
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

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://symbaloo.com/embed/tic-tacbasicos-edu', 'webmix', { slug: 'tic-tacbasicos-edu' }],
  ['https://www.symbaloo.com/EMBED/tic-tacbasicos-edu', 'webmix', { slug: 'tic-tacbasicos-edu' }],
  ['https://www.symbaloo.com/embed/tic-tacbasicos-edu/', 'webmix', { slug: 'tic-tacbasicos-edu' }],
  [
    'https://www.symbaloo.com/embed/SHARED/AAAAAtohsPUAA41_HDPALA==',
    'shared',
    { token: 'AAAAAtohsPUAA41_HDPALA==' },
  ],
]

const refusedEmbedValues: Array<string> = [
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

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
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

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.symbaloo.com/EMBED/tic-tacbasicos-edu/',
    'https://www.symbaloo.com/embed/tic-tacbasicos-edu',
  ],
  [
    'https://symbaloo.com/Mix/tic-tacbasicos-edu',
    'https://www.symbaloo.com/embed/tic-tacbasicos-edu',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.symbaloo.com/embed/tic-tacbasicos-edu',
    'https://www.symbaloo.com/mix/tic-tacbasicos-edu',
  ],
  [
    'https://edu.symbaloo.com/mix/tic-tacbasicos-edu',
    'https://www.symbaloo.com/mix/tic-tacbasicos-edu',
  ],
]

describe('symbaloo', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(symbaloo, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(symbaloo.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(symbaloo, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(symbaloo.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(symbaloo, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(symbaloo, [value, expected], true)
    })
  })
})
