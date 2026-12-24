import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { netease } from './netease.js'

const embedCases: Array<EmbedCase> = [
  ['https://music.163.com/outchain/player?type=2&id=1392990601', 'song', { id: '1392990601' }],
  [
    'https://music.163.com/outchain/player?type=2&id=1392990601&auto=1&height=66',
    'song',
    { id: '1392990601' },
  ],
  [
    'https://music.163.com/outchain/player?type=0&id=2105474477&auto=0&height=430',
    'playlist',
    { id: '2105474477' },
  ],
  ['https://music.163.com/outchain/player?type=1&id=34751981', 'album', { id: '34751981' }],
  ['https://music.163.com/outchain/player?type=3&id=2066770638', 'program', { id: '2066770638' }],
  ['https://music.163.com/outchain/player?type=4&id=792544462', 'djradio', { id: '792544462' }],
  ['https://music.163.com/outchain/player?id=1392990601&type=2', 'song', { id: '1392990601' }],
  ['http://music.163.com/outchain/player?type=2&id=1392990601', 'song', { id: '1392990601' }],
  [
    'http://music.163.com/style/swf/widget.swf?sid=409872507&type=2&auto=0&width=320&height=66',
    'song',
    { id: '409872507' },
  ],
  ['https://music.163.com/song?id=1392990601', 'song', { id: '1392990601' }],
  ['https://music.163.com/#/song?id=1392990601', 'song', { id: '1392990601' }],
  ['https://music.163.com/playlist?id=2105474477', 'playlist', { id: '2105474477' }],
  ['https://music.163.com/#/playlist?id=2105474477', 'playlist', { id: '2105474477' }],
  ['https://music.163.com/album?id=34751981', 'album', { id: '34751981' }],
  ['https://music.163.com/program?id=2066770638', 'program', { id: '2066770638' }],
  ['https://music.163.com/djradio?id=792544462', 'djradio', { id: '792544462' }],
  ['https://music.163.com/#/djradio?id=792544462', 'djradio', { id: '792544462' }],
  [
    'https://music.163.com/m/song?id=1392990601',
    'song',
    { scheme: 'https', host: 'music.163.com', id: '1392990601' },
  ],
  [
    'https://music.163.com/m/playlist?id=2105474477',
    'playlist',
    { scheme: 'https', host: 'music.163.com', id: '2105474477' },
  ],
  [
    'https://music.163.com/m/album?id=34751981',
    'album',
    { scheme: 'https', host: 'music.163.com', id: '34751981' },
  ],
  [
    'https://music.163.com/m/program?id=2066770638',
    'program',
    { scheme: 'https', host: 'music.163.com', id: '2066770638' },
  ],
  [
    'https://music.163.com/m/djradio?id=792544462',
    'djradio',
    { scheme: 'https', host: 'music.163.com', id: '792544462' },
  ],
  [
    'https://y.music.163.com/m/song?id=1392990601',
    'song',
    { scheme: 'https', host: 'y.music.163.com', id: '1392990601' },
  ],
  [
    'https://y.music.163.com/m/playlist?id=2105474477',
    'playlist',
    { scheme: 'https', host: 'y.music.163.com', id: '2105474477' },
  ],
  [
    'https://y.music.163.com/m/album?id=34751981',
    'album',
    { scheme: 'https', host: 'y.music.163.com', id: '34751981' },
  ],
  [
    'https://y.music.163.com/m/program?id=2066770638',
    'program',
    { scheme: 'https', host: 'y.music.163.com', id: '2066770638' },
  ],
  [
    'https://y.music.163.com/m/djradio?id=792544462',
    'djradio',
    { scheme: 'https', host: 'y.music.163.com', id: '792544462' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://music.163.com/outchain/player/?type=3&id=2066770638&height=66',
    'program',
    { id: '2066770638' },
  ],
  ['https://music.163.com/OUTCHAIN/PLAYER?type=2&id=1392990601', 'song', { id: '1392990601' }],
]

const refusedEmbedValues: Array<string> = [
  'https://music.163.com/outchain/player?type=9&id=1392990601&height=66',
  'https://music.163.com/outchain/player?type=toString&id=1392990601',
  'https://music.163.com/outchain/player?type=2&id=../../evil&height=66',
  'https://music.163.com/outchain/player?type=2',
  'https://music.163.com/x/outchain/player?type=2&id=1392990601',
  'https://music.163.com/outchain/player/extra?type=2&id=1392990601',
  'https://music.163.com/style/swf/widget.swf?type=2&auto=0',
  'https://music.163.com/x/style/swf/widget.swf?sid=409872507&type=2',
  'https://music.163.com/style/swf/widget.swf/extra?sid=409872507&type=2',
  'https://music.163.com/artist?id=6452',
  'https://evil.test/outchain/player?type=2&id=1392990601',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://music.163.com/outchain/player?type=2&id=1392990601&auto=1&height=66&utm_source=wechat',
    'https://music.163.com/outchain/player?type=2&id=1392990601',
  ],
  [
    'https://music.163.com/outchain/player?type=0&id=2105474477&auto=0&height=430',
    'https://music.163.com/outchain/player?type=0&id=2105474477',
  ],
  [
    'http://music.163.com/style/swf/widget.swf?sid=409872507&type=2&auto=0&width=320&height=66',
    'https://music.163.com/outchain/player?type=2&id=409872507',
  ],
  [
    'https://music.163.com/song?id=1392990601',
    'https://music.163.com/outchain/player?type=2&id=1392990601',
  ],
  [
    'https://music.163.com/#/playlist?id=2105474477',
    'https://music.163.com/outchain/player?type=0&id=2105474477',
  ],
  [
    'https://music.163.com/djradio?id=792544462',
    'https://music.163.com/outchain/player?type=4&id=792544462',
  ],
  [
    'https://y.music.163.com/m/song?id=1392990601&userid=1',
    'https://music.163.com/outchain/player?type=2&id=1392990601',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://music.163.com/outchain/player/?type=3&id=2066770638&height=66',
    'https://music.163.com/outchain/player?type=3&id=2066770638',
  ],
  [
    'https://music.163.com/OUTCHAIN/PLAYER?type=2&id=1392990601',
    'https://music.163.com/outchain/player?type=2&id=1392990601',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://music.163.com/outchain/player?type=2&id=1392990601',
    'https://music.163.com/song?id=1392990601',
  ],
  [
    'https://music.163.com/outchain/player?type=0&id=2105474477',
    'https://music.163.com/playlist?id=2105474477',
  ],
  [
    'https://music.163.com/outchain/player?type=1&id=34751981',
    'https://music.163.com/album?id=34751981',
  ],
  [
    'https://music.163.com/outchain/player?type=3&id=2066770638',
    'https://music.163.com/program?id=2066770638',
  ],
  [
    'https://music.163.com/outchain/player?type=4&id=792544462',
    'https://music.163.com/djradio?id=792544462',
  ],
  ['https://y.music.163.com/m/song?id=1392990601', 'https://music.163.com/song?id=1392990601'],
]

const embedPageReadCases: Array<[string, Record<string, string>]> = [
  ['https://music.163.com/m/song?id=1392990601', { id: '1392990601' }],
  ['https://music.163.com/m/playlist?id=2105474477', { id: '2105474477' }],
  ['https://music.163.com/m/album?id=34751981', { id: '34751981' }],
  ['https://music.163.com/m/program?id=2066770638', { id: '2066770638' }],
  ['https://music.163.com/m/djradio?id=792544462', { id: '792544462' }],
  ['https://y.music.163.com/m/song?id=1392990601', { id: '1392990601' }],
  ['https://y.music.163.com/m/playlist?id=2105474477', { id: '2105474477' }],
  ['https://y.music.163.com/m/album?id=34751981', { id: '34751981' }],
  ['https://y.music.163.com/m/program?id=2066770638', { id: '2066770638' }],
  ['https://y.music.163.com/m/djradio?id=792544462', { id: '792544462' }],
]

describe('netease', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(netease, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(netease.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(netease, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(netease.getPageUrl(value)).toBe(expected)
  })

  it.each(embedPageReadCases)('should read the page %s', (value, expected) => {
    const read = netease.readPageUrl(value)

    expect(read?.values).toMatchObject(expected)
  })

  it('should own the mobile host', () => {
    const value = 'https://y.music.163.com/m/song?id=1392990601'

    expect(netease.isOwnHost(value)).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(netease, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(netease, [value, expected], true)
    })
  })
})
