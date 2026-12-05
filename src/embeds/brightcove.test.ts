import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { brightcove } from './brightcove.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://players.brightcove.net/6101674909001/jo35ggX8qg_default/index.html?videoId=6363078307112',
    'video',
    { account: '6101674909001', player: 'jo35ggX8qg', embed: 'default', videoId: '6363078307112' },
  ],
  [
    'https://players.brightcove.net/1234567890/default_default/index.html?videoId=ref:my-video',
    'video',
    { account: '1234567890', player: 'default', embed: 'default', videoId: 'ref:my-video' },
  ],
  [
    'https://players.brightcove.net/1234567890/AbCdEf_custom/index.html?videoId=6098765432&language=es',
    'video',
    {
      account: '1234567890',
      player: 'AbCdEf',
      embed: 'custom',
      videoId: '6098765432',
      language: 'es',
    },
  ],
  [
    'https://players.brightcove.net/1752604059001/H1TMG31PW_default/index.html?playlistId=2764931906001',
    'playlist',
    {
      account: '1752604059001',
      player: 'H1TMG31PW',
      embed: 'default',
      playlistId: '2764931906001',
    },
  ],
  [
    'https://players.brightcove.net/78144477/rJTUsTUa_default/index.html?playlistId=5542458508001&playlistVideoId=5535319443001',
    'playlist',
    {
      account: '78144477',
      player: 'rJTUsTUa',
      embed: 'default',
      playlistId: '5542458508001',
      playlistVideoId: '5535319443001',
    },
  ],
  [
    'https://players.brightcove.net/1234567890/default_default/index.html?playlistId=5542458508001&videoId=6098765432',
    'video',
    { account: '1234567890', player: 'default', embed: 'default', videoId: '6098765432' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://players.brightcove.net/6101674909001/jo35ggX8qg_default/INDEX.HTML?videoId=6363078307112',
    'video',
    { account: '6101674909001', player: 'jo35ggX8qg', embed: 'default', videoId: '6363078307112' },
  ],
  [
    'https://players.brightcove.net/1234567890/default_default/index.html?videoId=6098765432&amp;language=es',
    'video',
    {
      account: '1234567890',
      player: 'default',
      embed: 'default',
      videoId: '6098765432',
      language: 'es',
    },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://players.brightcove.net/1234567890/default_default/index.html',
  'https://players.brightcove.net/1234567890/default_default/index.min.js',
  'https://players.brightcove.net/1234567890/_default_default/index.html?videoId=6098765432',
  'https://players.brightcove.net/1234567890/index.html?videoId=6098765432',
  'https://studio.brightcove.net/1234567890/default_default/index.html?videoId=1',
  'https://players.brightcove.net.evil.test/1234567890/default_default/index.html?videoId=6098765432',
  'http://c.brightcove.com/services/viewer/federated_f9/19517958001?isVid=1&publisherID=1660622131',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'http://players.brightcove.net/6101674909001/jo35ggX8qg_default/index.html?videoId=6363078307112',
    'https://players.brightcove.net/6101674909001/jo35ggX8qg_default/index.html?videoId=6363078307112',
  ],
  [
    'https://players.brightcove.net/1234567890/default_default/index.html?videoId=6098765432&autoplay=true&muted=true',
    'https://players.brightcove.net/1234567890/default_default/index.html?videoId=6098765432',
  ],
  [
    'https://players.brightcove.net/1234567890/default_default/index.html?playlistId=5542458508001&videoId=6098765432',
    'https://players.brightcove.net/1234567890/default_default/index.html?videoId=6098765432',
  ],
  [
    'https://players.brightcove.net/78144477/rJTUsTUa_default/index.html?playlistId=5542458508001&playlistVideoId=5535319443001&autoplay=1',
    'https://players.brightcove.net/78144477/rJTUsTUa_default/index.html?playlistId=5542458508001&playlistVideoId=5535319443001',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://players.brightcove.net/1234567890/default_default/index.html?videoId=6098765432&amp;language=es&amp;mute=1',
    'https://players.brightcove.net/1234567890/default_default/index.html?videoId=6098765432&language=es',
  ],
]

describe('brightcove', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(brightcove, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(brightcove.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(brightcove, [value, expected], false)
  })

  it('should build the player of a video', () => {
    const value = {
      account: '1234567890',
      player: 'default',
      embed: 'default',
      videoId: '42',
    }
    const expected =
      'https://players.brightcove.net/1234567890/default_default/index.html?videoId=42'

    expect(brightcove.buildUrl('video', value)).toBe(expected)
  })

  it.todo('should read the Flash player of a video', () => {
    // `c.brightcove.com/services/viewer/federated_f9/{player}` names the account in `publisherID`
    // or inside the `playerKey`, and the video in the Flash variables of its element, so no row
    // reads both from the URL.
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(brightcove, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(brightcove, [value, expected], true)
    })
  })
})
