import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { aparat } from './aparat.js'

const embedCases: Array<EmbedCase> = [
  ['https://www.aparat.com/video/video/embed/videohash/9o8zZ/vt/frame', 'video', { id: '9o8zZ' }],
  ['https://www.aparat.com/video/video/embed/videohash/9o8zZ', 'video', { id: '9o8zZ' }],
  ['https://www.aparat.com/embed/inTtf', 'video', { id: 'inTtf' }],
  ['https://www.aparat.com/v/GrA49', 'video', { id: 'GrA49' }],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://aparat.com/video/video/embed/videohash/9o8zZ/vt/frame', 'video', { id: '9o8zZ' }],
  ['https://www.aparat.com/video/video/embed/videohash/9o8zZ/vt/frame/', 'video', { id: '9o8zZ' }],
  ['https://www.aparat.com/v/pew7J/', 'video', { id: 'pew7J' }],
]

const refusedEmbedValues: Array<string> = [
  'https://www.aparat.com/embed/',
  'https://www.aparat.com/embed/inTtf/extra',
  'https://www.aparat.com/video/video/embed/videohash/9o8zZ/vt/frame/extra',
  'https://www.aparat.com/video/video/embed/videohash/..%2Fx/vt/frame',
  'https://www.aparat.com/VIDEO/video/embed/videohash/9o8zZ/vt/frame',
  'https://www.aparat.com/x/video/video/embed/videohash/9o8zZ/vt/frame',
  'https://evil.test/video/video/embed/videohash/9o8zZ/vt/frame',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.aparat.com/embed/inTtf?data[rnddiv]=44112505781&data[responsive]=yes',
    'https://www.aparat.com/video/video/embed/videohash/inTtf/vt/frame',
  ],
  [
    'https://www.aparat.com/v/GrA49',
    'https://www.aparat.com/video/video/embed/videohash/GrA49/vt/frame',
  ],
  [
    'http://www.aparat.com/video/video/embed/videohash/9o8zZ',
    'https://www.aparat.com/video/video/embed/videohash/9o8zZ/vt/frame',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://aparat.com/embed/inTtf',
    'https://www.aparat.com/video/video/embed/videohash/inTtf/vt/frame',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.aparat.com/embed/inTtf', 'https://www.aparat.com/v/inTtf'],
  [
    'https://www.aparat.com/video/video/embed/videohash/9o8zZ/vt/frame',
    'https://www.aparat.com/v/9o8zZ',
  ],
  ['https://www.aparat.com/v/GrA49', 'https://www.aparat.com/v/GrA49'],
]

describe('aparat', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(aparat, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(aparat.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(aparat, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(aparat.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(aparat, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(aparat, [value, expected], true)
    })
  })
})
