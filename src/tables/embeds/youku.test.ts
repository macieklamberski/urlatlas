import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { youku } from './youku.js'

const embedCases: Array<EmbedCase> = [
  ['https://player.youku.com/embed/XOTEzMzM3MTY0', 'video', { id: 'XOTEzMzM3MTY0' }],
  ['http://player.youku.com/embed/XNDUyNTczMDEyOA==', 'video', { id: 'XNDUyNTczMDEyOA==' }],
  ['http://player.youku.com/player.php/sid/XODA2NTQwODc2/v.swf', 'video', { id: 'XODA2NTQwODc2' }],
  [
    'http://static.youku.com/v1.0.0080/v/swf/qplayer.swf?VideoIDS=XMTE4Mzc2NTcy',
    'video',
    { version: 'v1.0.0080', player: 'qplayer', id: 'XMTE4Mzc2NTcy' },
  ],
  [
    'http://static.youku.com/v1.0.0638/v/swf/loader.swf?VideoIDS=XMTQ3OTM4MzMxMg',
    'video',
    { version: 'v1.0.0638', player: 'loader', id: 'XMTQ3OTM4MzMxMg' },
  ],
  ['https://v.youku.com/v_show/id_XMzcyOTE3NDQ=.html', 'video', { id: 'XMzcyOTE3NDQ=' }],
  [
    'http://player.youku.com/player.php/Type/Folder/Fid/3973501/Ob/1/Pt/2/sid/XMTM0ODQyODI0/v.swf',
    'video',
    { folder: '3973501', order: '1', position: '2', id: 'XMTM0ODQyODI0' },
  ],
  [
    'http://player.youku.com/player.php/Type/Folder/Fid/23447322/Ob/1/sid/XODY3NzcyMDQw/v.swf',
    'video',
    { folder: '23447322', order: '1', id: 'XODY3NzcyMDQw' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://player.youku.com/embed/XOTEzMzM3MTY0/', 'video', { id: 'XOTEzMzM3MTY0' }],
]

const refusedEmbedValues: Array<string> = [
  'https://player.youku.com/iframeapi',
  'https://player.youku.com/EMBED/XOTEzMzM3MTY0',
  'https://player.youku.com/player/embed/XODczMzU0NTAw',
  'https://player.youku.com/embed/XODczMzU0NTAw/v.swf',
  'http://player.youku.com/v/player.php/sid/XODczMzU0NTAw/v.swf',
  'http://player.youku.com/player.php/sid/XODczMzU0NTAw/v.swf/extra',
  'http://static.youku.com/x/v1.0.0080/v/swf/qplayer.swf?VideoIDS=XMTE4Mzc2NTcy',
  'http://static.youku.com/v1.0.0080/v/swf/qplayer.swf/extra?VideoIDS=XMTE4Mzc2NTcy',
  'https://evil.test/embed/XODczMzU0NTAw',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://player.youku.com/embed/XNTg1ODI0MTE1Mg==?client_id=d0b1b77a17cded3b',
    'https://player.youku.com/embed/XNTg1ODI0MTE1Mg==',
  ],
  ['http://player.youku.com/embed/XNzQ4ODAzMjI4', 'https://player.youku.com/embed/XNzQ4ODAzMjI4'],
  [
    'http://player.youku.com/player.php/sid/XODA2NTQwODc2/v.swf',
    'https://player.youku.com/embed/XODA2NTQwODc2',
  ],
  [
    'http://static.youku.com/v1.0.0080/v/swf/qplayer.swf?VideoIDS=XMTE4Mzc2NTcy&embedid=-&showAd=0',
    'https://player.youku.com/embed/XMTE4Mzc2NTcy',
  ],
  [
    'http://static.youku.com/v1.0.0149/v/swf/loader.swf?VideoIDS=XMTE4Mzc2NTcy&winType=adshow&isAutoPlay=true',
    'https://player.youku.com/embed/XMTE4Mzc2NTcy',
  ],
  [
    'https://v.youku.com/v_show/id_XODA2NTQwODc2.html',
    'https://player.youku.com/embed/XODA2NTQwODc2',
  ],
  [
    'http://player.youku.com/player.php/Type/Folder/Fid/3973501/Ob/1/Pt/2/sid/XMTM0ODQyODI0/v.swf',
    'https://player.youku.com/embed/XMTM0ODQyODI0',
  ],
  [
    'http://player.youku.com/player.php/Type/Folder/Fid/23447322/Ob/1/sid/XODY3NzcyMDQw/v.swf',
    'https://player.youku.com/embed/XODY3NzcyMDQw',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://player.youku.com/embed/XOTEzMzM3MTY0/', 'https://player.youku.com/embed/XOTEzMzM3MTY0'],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://player.youku.com/embed/XNDUyNTczMDEyOA==',
    'https://v.youku.com/v_show/id_XNDUyNTczMDEyOA==.html',
  ],
]

describe('youku', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(youku, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(youku.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(youku, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(youku.getPageUrl(value)).toBe(expected)
  })

  it.todo('should read the Flash player on the static host written with a trailing dot', () => {
    // `static.youku.com./v1.0.0080/v/swf/qplayer.swf?VideoIDS=…` names the same video, and a
    // host read takes no trailing dot.
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(youku, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(youku, [value, expected], true)
    })
  })
})
