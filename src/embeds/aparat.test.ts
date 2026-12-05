import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { aparat } from './aparat.js'

const playerCases: Array<PlayerCase> = [
  ['https://www.aparat.com/video/video/embed/videohash/9o8zZ/vt/frame', 'video', { id: '9o8zZ' }],
  ['https://www.aparat.com/video/video/embed/videohash/9o8zZ', 'video', { id: '9o8zZ' }],
  ['https://www.aparat.com/embed/inTtf', 'video', { id: 'inTtf' }],
  ['https://www.aparat.com/v/GrA49', 'video', { id: 'GrA49' }],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://aparat.com/video/video/embed/videohash/9o8zZ/vt/frame', 'video', { id: '9o8zZ' }],
  ['https://www.aparat.com/video/video/embed/videohash/9o8zZ/vt/frame/', 'video', { id: '9o8zZ' }],
  ['https://www.aparat.com/v/pew7J/', 'video', { id: 'pew7J' }],
]

const refusedPlayerValues: Array<string> = [
  'https://www.aparat.com/embed/',
  'https://www.aparat.com/embed/inTtf/extra',
  'https://www.aparat.com/video/video/embed/videohash/9o8zZ/vt/frame/extra',
  'https://www.aparat.com/video/video/embed/videohash/..%2Fx/vt/frame',
  'https://www.aparat.com/VIDEO/video/embed/videohash/9o8zZ/vt/frame',
  'https://www.aparat.com/x/video/video/embed/videohash/9o8zZ/vt/frame',
  'https://evil.test/video/video/embed/videohash/9o8zZ/vt/frame',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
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

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://aparat.com/embed/inTtf',
    'https://www.aparat.com/video/video/embed/videohash/inTtf/vt/frame',
  ],
]

describe('aparat', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(aparat, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(aparat.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(aparat, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(aparat, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(aparat, [value, expected], true)
    })
  })
})
