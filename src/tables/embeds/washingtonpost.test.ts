import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { washingtonpost } from './washingtonpost.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://player.washingtonpost.com/prod/powaEmbed.html?adBar=true&autoinit=true&org=wapo&playthrough=true&uuid=40d37288-f408-11e3-a4a8-8ac203a4c406',
    'video',
    { id: '40d37288-f408-11e3-a4a8-8ac203a4c406' },
  ],
  [
    'https://wapo.video-player.arcpublishing.com/prod/powaEmbed.html?org=wapo&uuid=6c688908-1e4f-4130-b5ca-e371afc1c78b',
    'video',
    { id: '6c688908-1e4f-4130-b5ca-e371afc1c78b' },
  ],
  [
    'https://www.washingtonpost.com/video/c/embed/6c688908-1e4f-4130-b5ca-e371afc1c78b',
    'video',
    { id: '6c688908-1e4f-4130-b5ca-e371afc1c78b' },
  ],
  [
    'https://www.washingtonpost.com/video/c/embed/6C688908-1E4F-4130-B5CA-E371AFC1C78B',
    'video',
    { id: '6C688908-1E4F-4130-B5CA-E371AFC1C78B' },
  ],
  [
    'http://www.washingtonpost.com/opinions/dana-milbank-political-sketch-an-oasis-at-the-dnc/2012/09/05/609cbc68-f753-11e1-8253-3f495ae70650_inline.html',
    'video',
    {
      section: 'opinions',
      slug: 'dana-milbank-political-sketch-an-oasis-at-the-dnc',
      year: '2012',
      month: '09',
      day: '05',
      id: '609cbc68-f753-11e1-8253-3f495ae70650',
    },
  ],
  [
    'https://www.washingtonpost.com/video/politics/we-have-reached-a-deal-trump-says-shutdown-will-end/2019/01/25/6c688908-1e4f-4130-b5ca-e371afc1c78b_video.html',
    'video',
    {
      section: 'politics',
      slug: 'we-have-reached-a-deal-trump-says-shutdown-will-end',
      year: '2019',
      month: '01',
      day: '25',
      id: '6c688908-1e4f-4130-b5ca-e371afc1c78b',
    },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://www.washingtonpost.com/video/c/embed/6c688908-1e4f-4130-b5ca-e371afc1c78b/',
    'video',
    { id: '6c688908-1e4f-4130-b5ca-e371afc1c78b' },
  ],
  [
    'https://www.washingtonpost.com/VIDEO/C/EMBED/6c688908-1e4f-4130-b5ca-e371afc1c78b',
    'video',
    { id: '6c688908-1e4f-4130-b5ca-e371afc1c78b' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'http://www.washingtonpost.com/national/raw-video-storms-rip-through-east-coast/2012/06/30/gJQA0E1tEW_inline.html',
  'https://www.washingtonpost.com/x/video/c/embed/6c688908-1e4f-4130-b5ca-e371afc1c78b',
  'https://www.washingtonpost.com/video/c/embed/6c688908-1e4f-4130-b5ca-e371afc1c78b/extra',
  'http://www.washingtonpost.com/opinions/dana-milbank-political-sketch-an-oasis-at-the-dnc/2012/09/05/609cbc68-f753-11e1-8253-3f495ae70650_inline.html/extra',
  'http://www.washingtonpost.com/wp-srv/special/politics/track-presidential-campaign-ads-2012/video-embed/?flvURL=%2Fmedia%2Fcmag%2Fpresrestoreourfuture-saved.m4v&width=480&height=270',
  'https://wapo.video-player.arcpublishing.com/prod/powaEmbed.html?org=tbt&uuid=6c688908-1e4f-4130-b5ca-e371afc1c78b',
  'https://player.washingtonpost.com/video/c/embed/6c688908-1e4f-4130-b5ca-e371afc1c78b',
  'https://evil.test/video/c/embed/6c688908-1e4f-4130-b5ca-e371afc1c78b',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://player.washingtonpost.com/prod/powaEmbed.html?adBar=true&autoinit=true&org=wapo&playthrough=true&uuid=40d37288-f408-11e3-a4a8-8ac203a4c406',
    'https://www.washingtonpost.com/video/c/embed/40d37288-f408-11e3-a4a8-8ac203a4c406',
  ],
  [
    'https://wapo.video-player.arcpublishing.com/prod/powaEmbed.html?org=wapo&uuid=6c688908-1e4f-4130-b5ca-e371afc1c78b',
    'https://www.washingtonpost.com/video/c/embed/6c688908-1e4f-4130-b5ca-e371afc1c78b',
  ],
  [
    'http://www.washingtonpost.com/opinions/dana-milbank-political-sketch-an-oasis-at-the-dnc/2012/09/05/609cbc68-f753-11e1-8253-3f495ae70650_inline.html',
    'https://www.washingtonpost.com/video/c/embed/609cbc68-f753-11e1-8253-3f495ae70650',
  ],
  [
    'https://www.washingtonpost.com/video/politics/we-have-reached-a-deal-trump-says-shutdown-will-end/2019/01/25/6c688908-1e4f-4130-b5ca-e371afc1c78b_video.html',
    'https://www.washingtonpost.com/video/c/embed/6c688908-1e4f-4130-b5ca-e371afc1c78b',
  ],
  [
    'https://www.washingtonpost.com/video/c/embed/6c688908-1e4f-4130-b5ca-e371afc1c78b?autoplay=true&utm_source=feed',
    'https://www.washingtonpost.com/video/c/embed/6c688908-1e4f-4130-b5ca-e371afc1c78b',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'http://www.washingtonpost.com/opinions/dana-milbank-political-sketch-an-oasis-at-the-dnc/2012/09/05/609cbc68-f753-11e1-8253-3f495ae70650_INLINE.HTML',
    'https://www.washingtonpost.com/video/c/embed/609cbc68-f753-11e1-8253-3f495ae70650',
  ],
  [
    'https://washingtonpost.com/video/c/embed/6c688908-1e4f-4130-b5ca-e371afc1c78b',
    'https://www.washingtonpost.com/video/c/embed/6c688908-1e4f-4130-b5ca-e371afc1c78b',
  ],
]

describe('washingtonpost', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(washingtonpost, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(washingtonpost.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(washingtonpost, [value, expected], false)
  })

  it('should build the embed of a video', () => {
    const value = { id: '6c688908-1e4f-4130-b5ca-e371afc1c78b' }
    const expected =
      'https://www.washingtonpost.com/video/c/embed/6c688908-1e4f-4130-b5ca-e371afc1c78b'

    expect(washingtonpost.buildUrl('video', value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(washingtonpost, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(washingtonpost, [value, expected], true)
    })
  })
})
