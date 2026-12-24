import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { mrcvideo } from './mrcvideo.js'

const embedCases: Array<EmbedCase> = [
  ['https://mrcvideo.org/embed/101728', 'video', { id: '101728' }],
  ['https://mrctv.org/embed/101728', 'video', { scheme: 'https', host: 'mrctv.org', id: '101728' }],
  [
    'http://www.mrctv.org/embed/118355',
    'video',
    { scheme: 'http', host: 'www.mrctv.org', id: '118355' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://www.mrctv.org/EMBED/101728',
    'video',
    { scheme: 'https', host: 'www.mrctv.org', id: '101728' },
  ],
  ['https://mrcvideo.org/embed/101728/', 'video', { id: '101728' }],
]

const refusedEmbedValues: Array<string> = [
  'https://mrcvideo.org/videos/chris-matthews-shameless-nasty-newt-gingrich',
  'https://mrcvideo.org/embed/',
  'https://mrcvideo.org/x/embed/101728',
  'https://mrcvideo.org/embed/101728/extra',
  'https://cdn.mrcvideo.org/embed/101728',
  'http://www.mrctv.org/jwplayer/player.swf',
  'https://evil.test/embed/101728',
  'https://mrcvideo.org.evil.test/embed/101728',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://mrctv.org/embed/101728', 'https://mrcvideo.org/embed/101728'],
  ['http://www.mrctv.org/embed/118355', 'https://mrcvideo.org/embed/118355'],
  ['https://mrcvideo.org/embed/101728?autoplay=1', 'https://mrcvideo.org/embed/101728'],
  ['https://mrcvideo.org/embed/101728?utm_source=example', 'https://mrcvideo.org/embed/101728'],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.mrctv.org/EMBED/101728', 'https://mrcvideo.org/embed/101728'],
  ['https://mrcvideo.org/embed/101728/', 'https://mrcvideo.org/embed/101728'],
]

describe('mrcvideo', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(mrcvideo, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(mrcvideo.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(mrcvideo, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(mrcvideo, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(mrcvideo, [value, expected], true)
    })
  })
})
