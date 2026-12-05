import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { foxnews } from './foxnews.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://video.foxnews.com/v/video-embed.html?video_id=6178327154001',
    'foxnews',
    { id: '6178327154001' },
  ],
  [
    'https://video.foxbusiness.com/v/video-embed.html?video_id=6355436296112',
    'foxbusiness',
    { id: '6355436296112' },
  ],
  ['https://video.foxnews.com/v/embed.js?id=5406119088001', 'foxnews', { id: '5406119088001' }],
  [
    'https://video.foxbusiness.com/v/embed.js?id=6355436296112',
    'foxbusiness',
    { id: '6355436296112' },
  ],
  ['https://video.foxnews.com/v/5406119088001', 'foxnews', { id: '5406119088001' }],
  [
    'https://video.foxbusiness.com/v/2717779528001/will-obamacare-hurt-productivity-in-america',
    'foxbusiness',
    { id: '2717779528001', slug: 'will-obamacare-hurt-productivity-in-america' },
  ],
  ['https://www.foxnews.com/video/5406119088001', 'foxnews', { id: '5406119088001' }],
  ['https://www.foxbusiness.com/video/6355436296112', 'foxbusiness', { id: '6355436296112' }],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://video.foxnews.com/v/5406119088001/', 'foxnews', { id: '5406119088001' }],
  [
    'https://video.foxnews.com/V/VIDEO-EMBED.HTML?VIDEO_ID=6178327154001',
    'foxnews',
    { id: '6178327154001' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://video.foxnews.com/v/embed.js?w=466&h=263',
  'https://video.foxnews.com/v/video-embed.html',
  'https://video.foxnews.com/v/zzpage/',
  'https://video.foxnews.com/embed.js?id=11896855&w=432&h=266',
  'https://video.foxnews.com/static/embed.js?id=5406119088001',
  'https://video.foxbusiness.com/v/other.html?id=6355436296112',
  'https://cdn.video.foxnews.com/v/embed.js?id=5406119088001',
  'https://video.foxnews.com.evil.test/v/embed.js?id=5406119088001',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://video.foxnews.com/v/embed.js?id=5406119088001&w=466&h=263',
    'https://video.foxnews.com/v/video-embed.html?video_id=5406119088001',
  ],
  [
    'https://video.foxnews.com/v/video-embed.html?video_id=6178327154001&loc=example.com&ref=https%3A%2F%2Fexample.com%2Fpost%2F&_xcf=',
    'https://video.foxnews.com/v/video-embed.html?video_id=6178327154001',
  ],
  [
    'https://video.foxnews.com/v/video-embed.html?video_id=6178327154001&id=5406119088001',
    'https://video.foxnews.com/v/video-embed.html?video_id=6178327154001',
  ],
  [
    'https://video.foxbusiness.com/v/6297488565001#sp=show-clips',
    'https://video.foxbusiness.com/v/video-embed.html?video_id=6297488565001',
  ],
  [
    'https://www.foxbusiness.com/video/6355436296112',
    'https://video.foxbusiness.com/v/video-embed.html?video_id=6355436296112',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'http://video.foxbusiness.com/v/2717779528001/will-obamacare-hurt-productivity-in-america/',
    'https://video.foxbusiness.com/v/video-embed.html?video_id=2717779528001',
  ],
]

describe('foxnews', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(foxnews, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(foxnews.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(foxnews, [value, expected], false)
  })

  it('should build the Fox Business player of a video', () => {
    const value = { id: '6355436296112' }
    const expected = 'https://video.foxbusiness.com/v/video-embed.html?video_id=6355436296112'

    expect(foxnews.buildUrl('foxbusiness', value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(foxnews, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(foxnews, [value, expected], true)
    })
  })
})
