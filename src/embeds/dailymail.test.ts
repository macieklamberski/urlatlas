import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { dailymail } from './dailymail.js'

const playerCases: Array<PlayerCase> = [
  ['https://www.dailymail.co.uk/embed/video/1763642.html', 'video', { id: '1763642' }],
  ['https://www.dailymail.com/embed/video/2685575.html', 'video', { id: '2685575' }],
  [
    'https://www.dailymail.co.uk/video/tvshowbiz/video-1763642/Video-look-Joaquin-Phoenix.html',
    'video',
    { channel: 'tvshowbiz', id: '1763642', slug: 'Video-look-Joaquin-Phoenix' },
  ],
  ['https://www.dailymail.com/video/video-1763642.html', 'video', { id: '1763642' }],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://dailymail.com/embed/video/1763642.html', 'video', { id: '1763642' }],
  ['https://www.dailymail.co.uk/EMBED/VIDEO/1763642.html', 'video', { id: '1763642' }],
  ['https://www.dailymail.com/embed/video/1763642.html/', 'video', { id: '1763642' }],
]

const refusedPlayerValues: Array<string> = [
  'https://www.dailymail.co.uk/embed/video/1763642',
  'https://www.dailymail.co.uk/news/embed/video/1763642.html',
  'https://www.dailymail.co.uk/embed/video/1763642.html/related',
  'https://videos.dailymail.co.uk/video/mol/2019/04/03/1763642/1024x576_MP4_1763642.mp4',
  'https://evil.test/embed/video/1763642.html',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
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

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.dailymail.co.uk/EMBED/VIDEO/1763642.html',
    'https://www.dailymail.co.uk/embed/video/1763642.html',
  ],
  [
    'https://dailymail.com/embed/video/1763642.html',
    'https://www.dailymail.com/embed/video/1763642.html',
  ],
]

describe('dailymail', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(dailymail, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(dailymail.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(dailymail, [value, expected], false)
  })

  it('should build the player on the UK edition', () => {
    const value = { id: '1763642' }
    const expected = 'https://www.dailymail.co.uk/embed/video/1763642.html'

    expect(dailymail.buildUrl('video', value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(dailymail, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(dailymail, [value, expected], true)
    })
  })
})
