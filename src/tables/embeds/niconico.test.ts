import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { niconico } from './niconico.js'

const embedCases: Array<EmbedCase> = [
  ['https://embed.nicovideo.jp/watch/sm9', 'video', { videoId: 'sm9' }],
  ['https://embed.nicovideo.jp/watch/sm9?from=30', 'video', { videoId: 'sm9', from: '30' }],
  [
    'https://ext.nicovideo.jp/thumb/sm12692698',
    'video',
    { scheme: 'https', host: 'ext.nicovideo.jp', videoId: 'sm12692698' },
  ],
  [
    'https://ext.nicovideo.jp/thumb_watch/sm9?w=490&h=307',
    'video',
    { scheme: 'https', host: 'ext.nicovideo.jp', videoId: 'sm9' },
  ],
  [
    'https://embed.nicovideo.jp/watch/sm9/script',
    'video',
    { scheme: 'https', host: 'embed.nicovideo.jp', videoId: 'sm9' },
  ],
  ['https://embed.nicovideo.jp/watch/1576909203', 'video', { videoId: '1576909203' }],
  ['https://live.nicovideo.jp/embed/lv346883570', 'program', { programId: 'lv346883570' }],
  [
    'https://live.nicovideo.jp/watch/lv346883570',
    'program',
    { scheme: 'https', host: 'live.nicovideo.jp', programId: 'lv346883570' },
  ],
  ['https://embed.nicovideo.jp/watch/lv346883570', 'program', { programId: 'lv346883570' }],
  ['https://nico.ms/sm9', 'video', { scheme: 'https', videoId: 'sm9' }],
  [
    'https://nico.ms/so38016254?from=30',
    'video',
    { scheme: 'https', videoId: 'so38016254', from: '30' },
  ],
  ['https://nico.ms/1576909203', 'video', { scheme: 'https', videoId: '1576909203' }],
  ['https://nico.ms/lv346883570', 'program', { programId: 'lv346883570' }],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://www.nicovideo.jp/watch/sm9',
    'video',
    { scheme: 'https', host: 'nicovideo.jp', videoId: 'sm9' },
  ],
  ['https://embed.nicovideo.jp/Watch/sm9', 'video', { videoId: 'sm9' }],
  ['https://embed.nicovideo.jp/watch/sm9/', 'video', { videoId: 'sm9' }],
  [
    'http://www.nicovideo.jp/thumb?v=sm10344',
    'video',
    { scheme: 'http', host: 'nicovideo.jp', videoId: 'sm10344' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://ext.nicovideo.jp/thumb_watch/',
  'https://ext.seiga.nicovideo.jp/thumb/im4572423',
  'https://ext.manga.nicovideo.jp/thumb/mg316785',
  'https://news.nicovideo.jp/watch/nw15391705',
  'https://manga.nicovideo.jp/watch/mg316785',
  'https://www.nicovideo.jp/ranking',
  'https://www.nicovideo.jp/api/watch/v3_guest/sm9',
  'https://evil.test/thumb/sm12692698',
  'https://nico.ms/im4572423',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://nicovideo.jp/watch/sm28553330', 'https://embed.nicovideo.jp/watch/sm28553330'],
  [
    'http://embed.nicovideo.jp/watch/sm28553330?oldScript=1&referer=http%3A%2F%2Fblog.livedoor.jp%2F&from=0',
    'https://embed.nicovideo.jp/watch/sm28553330?from=0',
  ],
  ['https://ext.nicovideo.jp/thumb_watch/sm9?w=490&h=307', 'https://embed.nicovideo.jp/watch/sm9'],
  ['https://live.nicovideo.jp/watch/lv346883570', 'https://live.nicovideo.jp/embed/lv346883570'],
  ['https://nico.ms/sm9?from=30', 'https://embed.nicovideo.jp/watch/sm9?from=30'],
  ['https://nico.ms/lv346883570', 'https://live.nicovideo.jp/embed/lv346883570'],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://embed.nicovideo.jp/Watch/sm9/', 'https://embed.nicovideo.jp/watch/sm9'],
  ['https://www.nicovideo.jp/watch/lv346883570', 'https://live.nicovideo.jp/embed/lv346883570'],
  ['http://www.nicovideo.jp/thumb?v=sm10344', 'https://embed.nicovideo.jp/watch/sm10344'],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  ['https://live.nicovideo.jp/embed/lv346883570', 'https://live.nicovideo.jp/watch/lv346883570'],
  ['https://embed.nicovideo.jp/watch/sm9?from=30', 'https://www.nicovideo.jp/watch/sm9'],
  ['https://nico.ms/sm9', 'https://www.nicovideo.jp/watch/sm9'],
]

const embedPageCases: Array<EmbedCase> = [
  ['https://nico.ms/sm9', 'video', { videoId: 'sm9' }],
  ['https://nico.ms/lv346883570', 'program', { programId: 'lv346883570' }],
]

describe('niconico', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(niconico, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(niconico.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(niconico, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(niconico.getPageUrl(value)).toBe(expected)
  })

  it.each(embedPageCases)('should read %s as the page of the %s embed', (value, key, params) => {
    expect(niconico.readPageUrl(value)).toMatchObject({ key, values: params })
  })

  it('should build the embed of a video', () => {
    const value = { videoId: 'sm9' }
    const expected = 'https://embed.nicovideo.jp/watch/sm9'

    expect(niconico.buildUrl('video', value)).toBe(expected)
  })

  it('should return undefined for the broadcast embed of a video id', () => {
    const value = { programId: 'sm9' }

    expect(niconico.buildUrl('program', value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(niconico, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(niconico, [value, expected], true)
    })
  })
})
