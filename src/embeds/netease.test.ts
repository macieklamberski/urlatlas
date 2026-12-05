import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { netease } from './netease.js'

const playerCases: Array<PlayerCase> = [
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
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://music.163.com/outchain/player/?type=3&id=2066770638&height=66',
    'program',
    { id: '2066770638' },
  ],
  ['https://music.163.com/OUTCHAIN/PLAYER?type=2&id=1392990601', 'song', { id: '1392990601' }],
]

const refusedPlayerValues: Array<string> = [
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

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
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
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://music.163.com/outchain/player/?type=3&id=2066770638&height=66',
    'https://music.163.com/outchain/player?type=3&id=2066770638',
  ],
  [
    'https://music.163.com/OUTCHAIN/PLAYER?type=2&id=1392990601',
    'https://music.163.com/outchain/player?type=2&id=1392990601',
  ],
]

describe('netease', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(netease, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(netease.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(netease, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(netease, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(netease, [value, expected], true)
    })
  })
})
