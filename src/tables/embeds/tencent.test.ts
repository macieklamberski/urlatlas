import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { tencent } from './tencent.js'

const embedCases: Array<EmbedCase> = [
  ['https://v.qq.com/txp/iframe/player.html?vid=x32618azryz', 'video', { vid: 'x32618azryz' }],
  ['https://v.qq.com/iframe/player.html?vid=q0505fjzdz9', 'video', { vid: 'q0505fjzdz9' }],
  ['https://v.qq.com/iframe/preview.html?vid=b0672b648dn', 'video', { vid: 'b0672b648dn' }],
  ['https://v.qq.com/x/page/x32618azryz.html', 'video', { vid: 'x32618azryz' }],
  ['https://v.qq.com/x/cover/bcmtqgpddsbj75k/g1423t1uwp5.html', 'video', { vid: 'g1423t1uwp5' }],
  ['http://static.video.qq.com/TPout.swf?vid=b0672b648dn', 'video', { vid: 'b0672b648dn' }],
  [
    'https://imgcache.qq.com/tencentvideo_v1/playerv3/TPout.swf?vid=z0381az2cdi',
    'video',
    { vid: 'z0381az2cdi' },
  ],
  ['https://v.qq.com/txp/iframe/player.html?vid=cover', 'video', { vid: 'cover' }],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://v.qq.com/TXP/IFRAME/PLAYER.HTML?vid=x32618azryz', 'video', { vid: 'x32618azryz' }],
]

const refusedEmbedValues: Array<string> = [
  'https://v.qq.com/txp/iframe/player.html?vid=v03604lrvan.mp4',
  'https://v.qq.com/txp/iframe/player.html?autoplay=true',
  'https://v.qq.com/x/txp/iframe/player.html?vid=v03604lrvan',
  'https://v.qq.com/txp/iframe/player.html/extra?vid=v03604lrvan',
  'https://v.qq.com/x/cover/bcmtqgpddsbj75k.html',
  'https://v.qq.com/x/cover/x/mzc00200q6eq64i.html',
  'http://static.video.qq.com/loader.swf?vid=u0015tdk4pp',
  'https://evil.test/TPout.swf?vid=u0015tdk4pp',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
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
    'https://v.qq.com/x/cover/bcmtqgpddsbj75k/g1423t1uwp5.html',
    'https://v.qq.com/txp/iframe/player.html?vid=g1423t1uwp5',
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

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://v.qq.com/TXP/IFRAME/PLAYER.HTML?vid=x32618azryz',
    'https://v.qq.com/txp/iframe/player.html?vid=x32618azryz',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://v.qq.com/txp/iframe/player.html?vid=x32618azryz',
    'https://v.qq.com/x/page/x32618azryz.html',
  ],
  [
    'http://static.video.qq.com/TPout.swf?vid=b0672b648dn',
    'https://v.qq.com/x/page/b0672b648dn.html',
  ],
]

describe('tencent', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(tencent, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(tencent.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(tencent, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(tencent.getPageUrl(value)).toBe(expected)
  })

  it('should build the embed of a video', () => {
    const value = { vid: 'x32618azryz' }
    const expected = 'https://v.qq.com/txp/iframe/player.html?vid=x32618azryz'

    expect(tencent.buildUrl('video', value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(tencent, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(tencent, [value, expected], true)
    })
  })
})
