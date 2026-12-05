import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { washingtonpost } from './washingtonpost.js'

const playerCases: Array<PlayerCase> = [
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

const edgePlayerCases: Array<PlayerCase> = [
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

const refusedPlayerValues: Array<string> = [
  'http://www.washingtonpost.com/national/raw-video-storms-rip-through-east-coast/2012/06/30/gJQA0E1tEW_inline.html',
  'https://www.washingtonpost.com/x/video/c/embed/6c688908-1e4f-4130-b5ca-e371afc1c78b',
  'https://www.washingtonpost.com/video/c/embed/6c688908-1e4f-4130-b5ca-e371afc1c78b/extra',
  'http://www.washingtonpost.com/opinions/dana-milbank-political-sketch-an-oasis-at-the-dnc/2012/09/05/609cbc68-f753-11e1-8253-3f495ae70650_inline.html/extra',
  'http://www.washingtonpost.com/wp-srv/special/politics/track-presidential-campaign-ads-2012/video-embed/?flvURL=%2Fmedia%2Fcmag%2Fpresrestoreourfuture-saved.m4v&width=480&height=270',
  'https://evil.test/video/c/embed/6c688908-1e4f-4130-b5ca-e371afc1c78b',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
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

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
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
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(washingtonpost, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(washingtonpost.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(washingtonpost, [value, expected], false)
  })

  it('should build the player of a video', () => {
    const value = { id: '6c688908-1e4f-4130-b5ca-e371afc1c78b' }
    const expected =
      'https://www.washingtonpost.com/video/c/embed/6c688908-1e4f-4130-b5ca-e371afc1c78b'

    expect(washingtonpost.buildUrl('video', value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(washingtonpost, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(washingtonpost, [value, expected], true)
    })
  })
})
