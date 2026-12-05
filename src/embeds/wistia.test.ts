import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { wistia } from './wistia.js'

const playerCases: Array<PlayerCase> = [
  ['https://fast.wistia.net/embed/iframe/2fg072pftb', 'media', { mediaId: '2fg072pftb' }],
  ['https://fast.wistia.net/embed/iframe/2FG072PFTB', 'media', { mediaId: '2FG072PFTB' }],
  [
    'https://fast.wistia.net/embed/iframe/2fg072pftb?time=30',
    'media',
    { mediaId: '2fg072pftb', time: '30' },
  ],
  [
    'https://fast.wistia.net/embed/medias/u3gz5bka6b',
    'media',
    { scheme: 'https', host: 'fast.wistia.net', mediaId: 'u3gz5bka6b' },
  ],
  [
    'https://fast.wistia.com/embed/iframe/2fg072pftb',
    'media',
    { scheme: 'https', host: 'fast.wistia.com', mediaId: '2fg072pftb' },
  ],
  [
    'https://fast.wistia.com/embed/medias/u3gz5bka6b.jsonp',
    'media',
    { scheme: 'https', host: 'fast.wistia.com', mediaId: 'u3gz5bka6b' },
  ],
  [
    'https://app.wistia.com/embed/medias/2fg072pftb',
    'media',
    { scheme: 'https', host: 'app.wistia.com', mediaId: '2fg072pftb' },
  ],
  [
    'https://acme.wistia.com/medias/jjxva47kic',
    'media',
    { scheme: 'https', host: 'acme.wistia.com', mediaId: 'jjxva47kic' },
  ],
  ['https://fast.wistia.net/embed/channel/sapab9p6qd', 'channel', { channelId: 'sapab9p6qd' }],
  [
    'https://fast.wistia.com/embed/channel/sapab9p6qd',
    'channel',
    { scheme: 'https', host: 'fast.wistia.com', channelId: 'sapab9p6qd' },
  ],
  [
    'https://home.wistia.com/channels/sapab9p6qd',
    'channel',
    { scheme: 'https', host: 'home.wistia.com', channelId: 'sapab9p6qd' },
  ],
  ['https://fast.wistia.net/embed/playlists/aodt9etokc', 'playlist', { playlistId: 'aodt9etokc' }],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://fast.wistia.net/EMBED/IFRAME/2fg072pftb', 'media', { mediaId: '2fg072pftb' }],
]

const refusedPlayerValues: Array<string> = [
  'https://fast.wistia.com/embed/medias/2fg072pftb.json',
  'https://fast.wistia.net/embed/iframe/..%2Fx',
  'https://fast.wistia.net/embed/constructor/sapab9p6qd',
  'https://fast.wistia.net/embed/gallery/sapab9p6qd',
  'https://fast.wistia.com/embed/medias/2fg072pftb/swatch',
  'https://embed-ssl.wistia.com/flash/embed_player_v2.0.swf?2015-02-27',
  'https://wistia.com/pricing',
  'https://fast.wistia.net.evil.test/embed/iframe/2fg072pftb',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://fast.wistia.net/embed/iframe/2fg072pftb?web_component=true&seo=false',
    'https://fast.wistia.net/embed/iframe/2fg072pftb',
  ],
  [
    'http://fast.wistia.net/embed/iframe/2fg072pftb?time=30&videoFoam=true',
    'https://fast.wistia.net/embed/iframe/2fg072pftb?time=30',
  ],
  [
    'https://fast.wistia.com/embed/medias/u3gz5bka6b.jsonp',
    'https://fast.wistia.net/embed/iframe/u3gz5bka6b',
  ],
  [
    'https://acme.wistia.com/medias/jjxva47kic?wvideo=jjxva47kic',
    'https://fast.wistia.net/embed/iframe/jjxva47kic',
  ],
  [
    'https://home.wistia.com/channels/sapab9p6qd',
    'https://fast.wistia.net/embed/channel/sapab9p6qd',
  ],
]

describe('wistia', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(wistia, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(wistia.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(wistia, [value, expected], false)
  })

  it('should build the player of a channel', () => {
    const value = { channelId: 'sapab9p6qd' }
    const expected = 'https://fast.wistia.net/embed/channel/sapab9p6qd'

    expect(wistia.buildUrl('channel', value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(wistia, [value, key, params], true)
    })
  })
})
