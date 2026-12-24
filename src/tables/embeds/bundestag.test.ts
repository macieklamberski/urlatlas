import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { bundestag } from './bundestag.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://webtv.bundestag.de/pservices/player/embed/nokey?e=bt-od&ep=69&a=144277506&c=7657467',
    'video',
    { id: '7657467' },
  ],
  ['https://webtv.bundestag.de/pservices/player/embed/nokey?c=7657467', 'video', { id: '7657467' }],
  [
    'https://webtv.bundestag.de/player/macros/bttv/hls/player.js?content=7197510&phi=default',
    'video',
    { id: '7197510' },
  ],
  ['https://www.bundestag.de/mediathek/video?videoid=7657467', 'video', { id: '7657467' }],
  ['https://www.bundestag.de/mediathek?videoid=7657467', 'video', { id: '7657467' }],
  ['https://dbtg.tv/cvid/7657467', 'video', { id: '7657467' }],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://webtv.bundestag.de/pservices/player/embed/nokey/?e=bt-od&ep=69&a=144277506&c=7657467',
    'video',
    { id: '7657467' },
  ],
  ['https://bundestag.de/mediathek/video?videoid=7657467', 'video', { id: '7657467' }],
]

const refusedEmbedValues: Array<string> = [
  'https://webtv.bundestag.de/pservices/player/embed/nokey?e=bt-od&ep=69',
  'https://webtv.bundestag.de/player/macros/bttv/hls/player.js?phi=default',
  'https://webtv.bundestag.de/player/macros/bttv/hls/player.js?c=7197510',
  'https://webtv.bundestag.de/x/pservices/player/embed/nokey?c=7657467',
  'https://webtv.bundestag.de/pservices/player/embed/nokey/extra?c=7657467',
  'https://webtv.bundestag.de/PSERVICES/player/embed/NOKEY?c=7657467',
  'https://webtv.bundestag.de/iptv/swf/xflv/showIt3.swf',
  'https://evil.test/pservices/player/embed/nokey?c=7616892',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://webtv.bundestag.de/pservices/player/embed/nokey?e=bt-od&ep=69&a=144277506&c=7657467&t=https%3A%2F%2Fdbtg.tv%2Fcvid%2F7657467',
    'https://webtv.bundestag.de/pservices/player/embed/nokey?e=bt-od&ep=69&a=144277506&c=7657467',
  ],
  [
    'https://webtv.bundestag.de/pservices/player/embed/nokey?c=7657467',
    'https://webtv.bundestag.de/pservices/player/embed/nokey?e=bt-od&ep=69&a=144277506&c=7657467',
  ],
  [
    'https://webtv.bundestag.de/player/macros/bttv/hls/player.js?content=7197510&phi=default',
    'https://webtv.bundestag.de/pservices/player/embed/nokey?e=bt-od&ep=69&a=144277506&c=7197510',
  ],
  [
    'https://dbtg.tv/cvid/7657467',
    'https://webtv.bundestag.de/pservices/player/embed/nokey?e=bt-od&ep=69&a=144277506&c=7657467',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://bundestag.de/mediathek?videoid=7657467',
    'https://webtv.bundestag.de/pservices/player/embed/nokey?e=bt-od&ep=69&a=144277506&c=7657467',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://webtv.bundestag.de/pservices/player/embed/nokey?e=bt-od&ep=69&a=144277506&c=7657467',
    'https://dbtg.tv/cvid/7657467',
  ],
]

describe('bundestag', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(bundestag, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(bundestag.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(bundestag, [value, expected], false)
  })

  it('should build the embed of a video', () => {
    const value = { id: '7657467' }
    const expected =
      'https://webtv.bundestag.de/pservices/player/embed/nokey?e=bt-od&ep=69&a=144277506&c=7657467'

    expect(bundestag.buildUrl('video', value)).toBe(expected)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(bundestag.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(bundestag, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(bundestag, [value, expected], true)
    })
  })
})
