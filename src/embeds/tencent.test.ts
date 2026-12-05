import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { tencent } from './tencent.js'

const playerCases: Array<PlayerCase> = [
  ['https://v.qq.com/txp/iframe/player.html?vid=x32618azryz', 'video', { vid: 'x32618azryz' }],
  ['https://v.qq.com/iframe/player.html?vid=q0505fjzdz9', 'video', { vid: 'q0505fjzdz9' }],
  ['https://v.qq.com/iframe/preview.html?vid=b0672b648dn', 'video', { vid: 'b0672b648dn' }],
  ['https://v.qq.com/x/page/x32618azryz.html', 'video', { vid: 'x32618azryz' }],
  ['http://static.video.qq.com/TPout.swf?vid=b0672b648dn', 'video', { vid: 'b0672b648dn' }],
  [
    'https://imgcache.qq.com/tencentvideo_v1/playerv3/TPout.swf?vid=z0381az2cdi',
    'video',
    { vid: 'z0381az2cdi' },
  ],
  ['https://v.qq.com/txp/iframe/player.html?vid=cover', 'video', { vid: 'cover' }],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://v.qq.com/TXP/IFRAME/PLAYER.HTML?vid=x32618azryz', 'video', { vid: 'x32618azryz' }],
]

const refusedPlayerValues: Array<string> = [
  'https://v.qq.com/txp/iframe/player.html?vid=v03604lrvan.mp4',
  'https://v.qq.com/txp/iframe/player.html?autoplay=true',
  'https://v.qq.com/x/txp/iframe/player.html?vid=v03604lrvan',
  'https://v.qq.com/txp/iframe/player.html/extra?vid=v03604lrvan',
  'http://static.video.qq.com/loader.swf?vid=u0015tdk4pp',
  'https://evil.test/TPout.swf?vid=u0015tdk4pp',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://v.qq.com/iframe/player.html?vid=q0505fjzdz9&tiny=0&auto=0',
    'https://v.qq.com/txp/iframe/player.html?vid=q0505fjzdz9',
  ],
  [
    'https://v.qq.com/iframe/preview.html?width=500&height=375&auto=0&vid=b0672b648dn',
    'https://v.qq.com/txp/iframe/player.html?vid=b0672b648dn',
  ],
  [
    'https://v.qq.com/x/page/x32618azryz.html',
    'https://v.qq.com/txp/iframe/player.html?vid=x32618azryz',
  ],
  [
    'http://static.video.qq.com/TPout.swf?vid=b0672b648dn&auto=0',
    'https://v.qq.com/txp/iframe/player.html?vid=b0672b648dn',
  ],
  [
    'https://imgcache.qq.com/tencentvideo_v1/playerv3/TPout.swf?max_age=86400&v=20161117&vid=z0381az2cdi&auto=0',
    'https://v.qq.com/txp/iframe/player.html?vid=z0381az2cdi',
  ],
  [
    'http://v.qq.com/txp/iframe/player.html?vid=x32618azryz&autoplay=true',
    'https://v.qq.com/txp/iframe/player.html?vid=x32618azryz',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://v.qq.com/TXP/IFRAME/PLAYER.HTML?vid=x32618azryz',
    'https://v.qq.com/txp/iframe/player.html?vid=x32618azryz',
  ],
]

describe('tencent', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(tencent, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(tencent.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(tencent, [value, expected], false)
  })

  it('should build the player of a video', () => {
    const value = { vid: 'x32618azryz' }
    const expected = 'https://v.qq.com/txp/iframe/player.html?vid=x32618azryz'

    expect(tencent.buildUrl('video', value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(tencent, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(tencent, [value, expected], true)
    })
  })
})
