import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { videopress } from './videopress.js'

const embedCases: Array<EmbedCase> = [
  ['https://video.wordpress.com/embed/gRb7trlt', 'video', { guid: 'gRb7trlt' }],
  [
    'https://videopress.com/embed/gRb7trlt',
    'video',
    { scheme: 'https', host: 'videopress.com', guid: 'gRb7trlt' },
  ],
  [
    'https://video.wordpress.com/embed/gRb7trlt?at=30&loop=1',
    'video',
    { guid: 'gRb7trlt', at: '30', loop: '1' },
  ],
  [
    'https://videopress.com/v/gRb7trlt',
    'video',
    { scheme: 'https', host: 'videopress.com', guid: 'gRb7trlt' },
  ],
  [
    'https://video.wordpress.com/v/gRb7trlt',
    'video',
    { scheme: 'https', host: 'video.wordpress.com', guid: 'gRb7trlt' },
  ],
  ['http://v0.wordpress.com/player.swf?guid=TxdSIdpO', 'video', { guid: 'TxdSIdpO' }],
  ['http://s0.videopress.com/player.swf?guid=kUJmAcSf', 'video', { guid: 'kUJmAcSf' }],
  ['http://v.wordpress.com/hrPKeL5t', 'video', { guid: 'hrPKeL5t' }],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://www.videopress.com/embed/gRb7trlt',
    'video',
    { scheme: 'https', host: 'videopress.com', guid: 'gRb7trlt' },
  ],
  ['https://video.wordpress.com/embed/gRb7trlt/', 'video', { guid: 'gRb7trlt' }],
  ['https://video.wordpress.com/EMBED/gRb7trlt', 'video', { guid: 'gRb7trlt' }],
]

const refusedEmbedValues: Array<string> = [
  'https://videopress.com/pricing/FLEAXUMB',
  'https://example.wordpress.com/2024/01/01/embed/FLEAXUMB/embed/',
  'https://evil.test/embed/FLEAXUMB',
  'http://s0.videopress.com/player.swf?v=1',
  'http://s0.videopress.com/player.swf/extra',
  'http://s0.videopress.com/other.swf',
  'http://v.wordpress.com/wp-content/plugins/video/flvplayer.swf?ver=1.21',
  'http://v.wordpress.com/',
  'http://v.wordpress.com/hrPKeL5t/extra',
  'http://v.wordpress.com/intro.swf',
  'http://v0.wordpress.com/hrPKeL5t',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://video.wordpress.com/embed/FLEAXUMB?cover=1&preloadContent=metadata&useAverageColor=1&hd=0',
    'https://video.wordpress.com/embed/FLEAXUMB',
  ],
  [
    'https://videopress.com/embed/bDC13L49?hd=1&autoPlay=0',
    'https://video.wordpress.com/embed/bDC13L49',
  ],
  [
    'https://videopress.com/embed/FLEAXUMB?at=42&loop=1&muted=1',
    'https://video.wordpress.com/embed/FLEAXUMB?at=42&loop=1',
  ],
  ['https://videopress.com/v/FLEAXUMB', 'https://video.wordpress.com/embed/FLEAXUMB'],
  [
    'http://v0.wordpress.com/player.swf?v=1.03&guid=TxdSIdpO&isDynamicSeeking=true',
    'https://video.wordpress.com/embed/TxdSIdpO',
  ],
  ['http://v.wordpress.com/hrPKeL5t', 'https://video.wordpress.com/embed/hrPKeL5t'],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.videopress.com/embed/gRb7trlt', 'https://video.wordpress.com/embed/gRb7trlt'],
  ['https://video.wordpress.com/EMBED/gRb7trlt/', 'https://video.wordpress.com/embed/gRb7trlt'],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  ['https://video.wordpress.com/embed/FLEAXUMB?at=30', 'https://videopress.com/v/FLEAXUMB'],
]

describe('videopress', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(videopress, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(videopress.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(videopress, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(videopress.getPageUrl(value)).toBe(expected)
  })

  it('should build the embed of a video', () => {
    const value = { guid: 'gRb7trlt' }
    const expected = 'https://video.wordpress.com/embed/gRb7trlt'

    expect(videopress.buildUrl('video', value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(videopress, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(videopress, [value, expected], true)
    })
  })
})
