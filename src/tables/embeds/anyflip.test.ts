import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { anyflip } from './anyflip.js'

const embedCases: Array<EmbedCase> = [
  ['https://anyflip.com/ndfrh/mjnh', 'book', { user: 'ndfrh', book: 'mjnh' }],
  ['https://online.anyflip.com/zruyy/qaan/index.html', 'book', { user: 'zruyy', book: 'qaan' }],
  [
    'https://online.anyflip.com/zruyy/qaan/index.html#p=5',
    'book',
    { user: 'zruyy', book: 'qaan', p: '5' },
  ],
  ['https://online.anyflip.com/vkip/uwqv/', 'book', { user: 'vkip', book: 'uwqv' }],
  [
    'https://online.anyflip.com/krqw/byjr/mobile/index.html',
    'book',
    { user: 'krqw', book: 'byjr' },
  ],
  [
    'https://online.anyflip.com/krqw/byjr/mobile/index.html#p=3',
    'book',
    { user: 'krqw', book: 'byjr', p: '3' },
  ],
  [
    'https://s3.amazonaws.com/online.anyflip.com/ffht/adhw/index.html',
    'book',
    { user: 'ffht', book: 'adhw' },
  ],
  [
    'https://s3.amazonaws.com/online.anyflip.com/zruyy/qaan/mobile/index.html',
    'book',
    { user: 'zruyy', book: 'qaan' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://anyflip.com/czzqm/wtbp/', 'book', { user: 'czzqm', book: 'wtbp' }],
  ['https://online.anyflip.com/zruyy/qaan', 'book', { user: 'zruyy', book: 'qaan' }],
  ['https://online.anyflip.com/zruyy/qaan/INDEX.HTML', 'book', { user: 'zruyy', book: 'qaan' }],
]

const refusedEmbedValues: Array<string> = [
  'https://online.anyflip.com/zruyy/',
  'https://online.anyflip.com/zruyy/qaan/files/shot.jpg',
  'https://s3.amazonaws.com/evil.test/zruyy/qaan/index.html',
  'https://evil.s3.amazonaws.com/zruyy/qaan/index.html',
  'https://evil.test/zruyy/qaan/index.html',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://anyflip.com/ndfrh/mjnh', 'https://online.anyflip.com/ndfrh/mjnh/index.html'],
  [
    'http://online.anyflip.com/zruyy/qaan/index.html',
    'https://online.anyflip.com/zruyy/qaan/index.html',
  ],
  [
    'https://online.anyflip.com/zruyy/qaan/index.html?utm_source=feed#p=5',
    'https://online.anyflip.com/zruyy/qaan/index.html#p=5',
  ],
  [
    'https://online.anyflip.com/krqw/byjr/mobile/index.html',
    'https://online.anyflip.com/krqw/byjr/index.html',
  ],
  [
    'https://s3.amazonaws.com/online.anyflip.com/ffht/adhw/index.html',
    'https://online.anyflip.com/ffht/adhw/index.html',
  ],
  [
    'https://online.anyflip.com/zruyy/qaan/index.html#page/2',
    'https://online.anyflip.com/zruyy/qaan/index.html',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://anyflip.com/czzqm/wtbp/', 'https://online.anyflip.com/czzqm/wtbp/index.html'],
  ['https://online.anyflip.com/vkip/uwqv', 'https://online.anyflip.com/vkip/uwqv/index.html'],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  ['https://online.anyflip.com/zruyy/qaan/index.html', 'https://anyflip.com/zruyy/qaan'],
  ['https://online.anyflip.com/zruyy/qaan/index.html#p=3', 'https://anyflip.com/zruyy/qaan'],
]

describe('anyflip', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(anyflip, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(anyflip.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(anyflip, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(anyflip.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(anyflip, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(anyflip, [value, expected], true)
    })
  })
})
