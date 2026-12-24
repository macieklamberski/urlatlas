import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { streamable } from './streamable.js'

const embedCases: Array<EmbedCase> = [
  ['https://streamable.com/e/qun2ij', 'video', { id: 'qun2ij' }],
  ['https://streamable.com/e/qun2ij?t=12&loop=0', 'video', { id: 'qun2ij', t: '12', loop: '0' }],
  ['https://streamable.com/o/qun2ij', 'video', { id: 'qun2ij' }],
  ['https://streamable.com/s/55miv/pnbzup', 'video', { id: '55miv', token: 'pnbzup' }],
  ['https://streamable.com/0891o', 'video', { id: '0891o' }],
  ['https://streamable.com/e/QUN2IJ', 'video', { id: 'QUN2IJ' }],
  [
    'https://streamable.com/m/matt-adams-strikes-out-swinging-9eqk7r',
    'clip',
    { slug: 'matt-adams-strikes-out-swinging-9eqk7r' },
  ],
  [
    'https://www.mlb.com/video/josh-rojas-homers-8-on-a-fly-ball-to-left-field',
    'clip',
    { slug: 'josh-rojas-homers-8-on-a-fly-ball-to-left-field' },
  ],
  [
    'https://www.mlb.com/rockies/video/daniel-bard-in-play-out-s-to-will-smith',
    'clip',
    { team: 'rockies', slug: 'daniel-bard-in-play-out-s-to-will-smith' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://www.streamable.com/e/qun2ij', 'video', { id: 'qun2ij' }],
  ['https://streamable.com/E/qun2ij', 'video', { id: 'qun2ij' }],
  ['https://streamable.com/e/qun2ij/', 'video', { id: 'qun2ij' }],
]

const refusedEmbedValues: Array<string> = [
  'https://streamable.com/',
  'https://streamable.com/x/e/qun2ij',
  'https://streamable.com/e/qun2ij/extra',
  'https://streamable.com/s/55miv',
  'https://streamable.com/s/55miv/pnbzup/extra',
  'https://streamable.com/m/andy-pages-covers-121-ft-to-send-game-7-to-extras/x',
  'https://streamable.com/mlbfilmroom/00u91h9ad3Lty1uCX356/genosotochado',
  'https://cdn-cf-east.streamable.com/qun2ij',
  'https://evil.test/e/qun2ij',
  'https://www.mlb.com/video/happs-leaping-catch-into-ivy/c-2388489783',
  'https://www.mlb.com/video/00u7mjff3NboqTTTt356/reels/christian-walker-defense',
  'https://www.mlb.com/rockies/fans/video/daniel-bard-in-play-out-s-to-will-smith',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://streamable.com/e/qun2ij?t=12&utm_source=feed', 'https://streamable.com/e/qun2ij?t=12'],
  ['https://streamable.com/e/wata?autoplay=1&logo=0&hd=1', 'https://streamable.com/e/wata'],
  ['https://streamable.com/o/0qn9bq#?secret=Rc7Ozk2Zaa', 'https://streamable.com/e/0qn9bq'],
  ['https://streamable.com/s/55miv/pnbzup', 'https://streamable.com/e/55miv'],
  ['https://streamable.com/hb7ie', 'https://streamable.com/e/hb7ie'],
  ['http://streamable.com/e/qun2ij', 'https://streamable.com/e/qun2ij'],
  [
    'https://streamable.com/m/andy-pages-covers-121-ft-to-send-game-7-to-extras?partnerId=web_video-playback-page_video-share',
    'https://streamable.com/m/andy-pages-covers-121-ft-to-send-game-7-to-extras',
  ],
  [
    'https://www.mlb.com/video/junior-caminero-crushes-463-foot-home-run?q=Junior%20Caminero&cp=CMS_FIRST',
    'https://streamable.com/m/junior-caminero-crushes-463-foot-home-run',
  ],
  [
    'https://www.mlb.com/rockies/video/daniel-bard-in-play-out-s-to-will-smith',
    'https://streamable.com/m/daniel-bard-in-play-out-s-to-will-smith',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.streamable.com/e/3qufhz', 'https://streamable.com/e/3qufhz'],
  ['https://streamable.com/E/qun2ij', 'https://streamable.com/e/qun2ij'],
  ['https://streamable.com/e/qun2ij/', 'https://streamable.com/e/qun2ij'],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  ['https://streamable.com/e/qun2ij?t=12&loop=0', 'https://streamable.com/qun2ij'],
  ['https://streamable.com/o/qun2ij', 'https://streamable.com/qun2ij'],
]

describe('streamable', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(streamable, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(streamable.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(streamable, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(streamable.getPageUrl(value)).toBe(expected)
  })

  it('should build the embed of a video', () => {
    const value = { id: 'qun2ij' }
    const expected = 'https://streamable.com/e/qun2ij'

    expect(streamable.buildUrl('video', value)).toBe(expected)
  })

  it('should build the embed of an MLB clip', () => {
    const value = { slug: 'matt-adams-strikes-out-swinging-9eqk7r' }
    const expected = 'https://streamable.com/m/matt-adams-strikes-out-swinging-9eqk7r'

    expect(streamable.buildUrl('clip', value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(streamable, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(streamable, [value, expected], true)
    })
  })
})
