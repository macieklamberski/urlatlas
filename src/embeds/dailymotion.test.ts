import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { dailymotion as dailymotionPlatform } from '../platforms/dailymotion.js'
import { dailymotion } from './dailymotion.js'

const playerCases: Array<PlayerCase> = [
  ['https://dai.ly/x7tgad0', 'video', { id: 'x7tgad0' }],
  [
    'https://dailymotion.fr/fr/video/x7tgad0',
    'video',
    { scheme: 'https', host: 'dailymotion.fr', language: 'fr', id: 'x7tgad0' },
  ],
  [
    'https://dailymotion.com/playlist/x6zqmk_some-playlist',
    'playlist',
    { scheme: 'https', host: 'dailymotion.com', id: 'x6zqmk', slug: 'some-playlist' },
  ],
  ['https://geo.dailymotion.com/player/xpiw2.html?video=x7tgad0', 'video', { id: 'x7tgad0' }],
  ['https://geo.dailymotion.com/player.html?video=x7tgad0', 'video', { id: 'x7tgad0' }],
  [
    'https://geo.dailymotion.com/player/xm0u7.html?video=x7tgad0',
    'video',
    { player: 'xm0u7', id: 'x7tgad0' },
  ],
  ['https://geo.dailymotion.com/player.html?playlist=x6zqmk', 'playlist', { id: 'x6zqmk' }],
  [
    'https://geo.dailymotion.com/player.html?playlist=x6zqmk_some-playlist',
    'playlist',
    { id: 'x6zqmk', slug: 'some-playlist' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://www.dailymotion.com/video/x7tgad0',
    'video',
    { scheme: 'https', host: 'dailymotion.com', id: 'x7tgad0' },
  ],
  [
    'https://www.dailymotion.com/video/x7tgad0_some-title',
    'video',
    { scheme: 'https', host: 'dailymotion.com', id: 'x7tgad0', slug: 'some-title' },
  ],
  [
    'https://www.dailymotion.com/fra/video/x7tgad0',
    'video',
    { scheme: 'https', host: 'dailymotion.com', language: 'fra', id: 'x7tgad0' },
  ],
  [
    'https://www.dailymotion.com/embed?video=x7tgad0',
    'video',
    { scheme: 'https', host: 'dailymotion.com', id: 'x7tgad0' },
  ],
  [
    'https://www.dailymotion.com/embed/?video=x7tgad0',
    'video',
    { scheme: 'https', host: 'dailymotion.com', id: 'x7tgad0' },
  ],
  [
    'https://www.dailymotion.com/embed/video/x7tgad0/',
    'video',
    { scheme: 'https', host: 'dailymotion.com', id: 'x7tgad0' },
  ],
  [
    'https://www.dailymotion.com/playlist/x6zqmk',
    'playlist',
    { scheme: 'https', host: 'dailymotion.com', id: 'x6zqmk' },
  ],
  [
    'https://www.dailymotion.com/embed/video/x7tgad0',
    'video',
    { scheme: 'https', host: 'dailymotion.com', id: 'x7tgad0' },
  ],
  [
    'https://www.dailymotion.fr/embed/video/x7tgad0',
    'video',
    { scheme: 'https', host: 'dailymotion.fr', id: 'x7tgad0' },
  ],
  [
    'https://www.dailymotion.com/embed/video/x7tgad0_some-title',
    'video',
    { scheme: 'https', host: 'dailymotion.com', id: 'x7tgad0', slug: 'some-title' },
  ],
  [
    'https://www.dailymotion.com/embed/fr/video/x7tgad0',
    'video',
    { scheme: 'https', host: 'dailymotion.com', language: 'fr', id: 'x7tgad0' },
  ],
  [
    'https://www.dailymotion.com/embed/us/video/x7tgad0',
    'video',
    { scheme: 'https', host: 'dailymotion.com', language: 'us', id: 'x7tgad0' },
  ],
  [
    'http://www.dailymotion.com/swf/video/x7tgad0',
    'video',
    { scheme: 'http', host: 'dailymotion.com', id: 'x7tgad0' },
  ],
  [
    'https://www.dailymotion.com/embed/video/x7tgad0?playlist=x6zqmk',
    'video',
    { scheme: 'https', host: 'dailymotion.com', id: 'x7tgad0', playlist: 'x6zqmk' },
  ],
  [
    'https://www.dailymotion.com/embed/fr/playlist/x6zqmk',
    'playlist',
    { scheme: 'https', host: 'dailymotion.com', language: 'fr', id: 'x6zqmk' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://www.dailymotion.com/embed/tag/x7tgad0',
  'https://www.dailymotion.de/embed/video/x7tgad0',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'http://kids.dailymotion.com/embed/video/xr3psq',
    'https://geo.dailymotion.com/player/xpiw2.html?video=xr3psq',
  ],
  [
    'http://beta.dailymotion.com/swf/x56g0s',
    'https://geo.dailymotion.com/player/xpiw2.html?video=x56g0s',
  ],
  ['https://dai.ly/x7tgad0', 'https://geo.dailymotion.com/player/xpiw2.html?video=x7tgad0'],
  [
    'https://geo.dailymotion.com/player.html?video=x7tgad0&startTime=42&utm_source=feed',
    'https://geo.dailymotion.com/player/xpiw2.html?video=x7tgad0&startTime=42',
  ],
  [
    'https://geo.dailymotion.com/player.html?playlist=x6zqmk_some-playlist',
    'https://geo.dailymotion.com/player/xpiw2.html?playlist=x6zqmk',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'http://www.dailymotion.com/swf/x56g0s&v3=1&related=1',
    'https://geo.dailymotion.com/player/xpiw2.html?video=x56g0s',
  ],
  [
    'http://www.dailymotion.com/swf/xapwti&amp;related=0',
    'https://geo.dailymotion.com/player/xpiw2.html?video=xapwti',
  ],
  [
    'http://www.dailymotion.com/swf/video/xcv6dv&related=1',
    'https://geo.dailymotion.com/player/xpiw2.html?video=xcv6dv',
  ],
  [
    'http://www.dailymotion.com/swf/video/xjck8j&quot;',
    'https://geo.dailymotion.com/player/xpiw2.html?video=xjck8j',
  ],
  [
    'https://www.dailymotion.com/video/x7tgad0_some-title?playlist=x6zqmk',
    'https://geo.dailymotion.com/player/xpiw2.html?video=x7tgad0&playlist=x6zqmk',
  ],
  [
    'https://www.dailymotion.com/embed/video/x7tgad0',
    'https://geo.dailymotion.com/player/xpiw2.html?video=x7tgad0',
  ],
]

describe('dailymotion', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(dailymotion, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(dailymotion.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(dailymotion, [value, expected], false)
  })

  it('should build the player of a video', () => {
    const value = { id: 'x7tgad0' }
    const expected = 'https://geo.dailymotion.com/player/xpiw2.html?video=x7tgad0'

    expect(dailymotion.buildUrl('video', value)).toBe(expected)
  })

  it('should build the player of a playlist', () => {
    const value = { id: 'x6zqmk' }
    const expected = 'https://geo.dailymotion.com/player/xpiw2.html?playlist=x6zqmk'

    expect(dailymotion.buildUrl('playlist', value)).toBe(expected)
  })

  it('should build the player from the values of a playlist page', () => {
    const value = dailymotionPlatform.pages.readUrl(
      'https://www.dailymotion.com/playlist/x6zqmk',
    )?.values
    const expected = 'https://geo.dailymotion.com/player/xpiw2.html?playlist=x6zqmk'

    expect(dailymotion.buildUrl('playlist', value)).toBe(expected)
  })

  it.todo('should read a start time written as start', () => {
    // `/embed/video/x7tgad0?start=42` starts where `startTime=42` does. A row cannot rename the
    // parameter, so the main URL drops it.
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(dailymotion, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(dailymotion, [value, expected], true)
    })
  })
})
