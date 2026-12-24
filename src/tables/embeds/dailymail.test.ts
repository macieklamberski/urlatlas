import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { dailymail } from './dailymail.js'

const embedCases: Array<EmbedCase> = [
  ['https://www.dailymail.co.uk/embed/video/1763642.html', 'video', { id: '1763642' }],
  ['https://www.dailymail.com/embed/video/2685575.html', 'video', { id: '2685575' }],
  [
    'https://www.dailymail.co.uk/video/tvshowbiz/video-1763642/Video-look-Joaquin-Phoenix.html',
    'video',
    { channel: 'tvshowbiz', id: '1763642', slug: 'Video-look-Joaquin-Phoenix' },
  ],
  ['https://www.dailymail.com/video/video-1763642.html', 'video', { id: '1763642' }],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://dailymail.com/embed/video/1763642.html', 'video', { id: '1763642' }],
  ['https://www.dailymail.co.uk/EMBED/VIDEO/1763642.html', 'video', { id: '1763642' }],
  ['https://www.dailymail.com/embed/video/1763642.html/', 'video', { id: '1763642' }],
]

const refusedEmbedValues: Array<string> = [
  'https://www.dailymail.co.uk/embed/video/1763642',
  'https://www.dailymail.co.uk/news/embed/video/1763642.html',
  'https://www.dailymail.co.uk/embed/video/1763642.html/related',
  'https://videos.dailymail.co.uk/video/mol/2019/04/03/1763642/1024x576_MP4_1763642.mp4',
  'https://evil.test/embed/video/1763642.html',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.dailymail.co.uk/embed/video/2076534.html?autoplay=true&utm_source=feed',
    'https://www.dailymail.co.uk/embed/video/2076534.html',
  ],
  [
    'http://www.dailymail.com/embed/video/2685575.html',
    'https://www.dailymail.com/embed/video/2685575.html',
  ],
  [
    'https://www.dailymail.co.uk/video/tvshowbiz/video-1763642/Video-look-Joaquin-Phoenix.html',
    'https://www.dailymail.co.uk/embed/video/1763642.html',
  ],
  [
    'https://www.dailymail.com/video/video-1763642.html',
    'https://www.dailymail.com/embed/video/1763642.html',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.dailymail.co.uk/EMBED/VIDEO/1763642.html',
    'https://www.dailymail.co.uk/embed/video/1763642.html',
  ],
  [
    'https://dailymail.com/embed/video/1763642.html',
    'https://www.dailymail.com/embed/video/1763642.html',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.dailymail.co.uk/embed/video/1763642.html',
    'https://www.dailymail.co.uk/video/video-1763642.html',
  ],
  [
    'https://www.dailymail.com/embed/video/2685575.html',
    'https://www.dailymail.com/video/video-2685575.html',
  ],
]

describe('dailymail', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(dailymail, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(dailymail.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(dailymail, [value, expected], false)
  })

  it('should build the embed on the UK edition', () => {
    const value = { id: '1763642' }
    const expected = 'https://www.dailymail.co.uk/embed/video/1763642.html'

    expect(dailymail.buildUrl('video', value)).toBe(expected)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(dailymail.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(dailymail, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(dailymail, [value, expected], true)
    })
  })
})
