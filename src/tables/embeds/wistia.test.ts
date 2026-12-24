import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { wistia } from './wistia.js'

const embedCases: Array<EmbedCase> = [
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
    { scheme: 'https', account: 'acme', mediaId: 'jjxva47kic' },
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

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://fast.wistia.net/EMBED/IFRAME/2fg072pftb', 'media', { mediaId: '2fg072pftb' }],
]

const refusedEmbedValues: Array<string> = [
  'https://fast.wistia.com/embed/medias/2fg072pftb.json',
  'https://fast.wistia.net/embed/iframe/..%2Fx',
  'https://fast.wistia.net/embed/constructor/sapab9p6qd',
  'https://fast.wistia.net/embed/gallery/sapab9p6qd',
  'https://fast.wistia.com/embed/medias/2fg072pftb/swatch',
  'https://embed-ssl.wistia.com/flash/embed_player_v2.0.swf?2015-02-27',
  'https://wistia.com/pricing',
  'https://fast.wistia.net.evil.test/embed/iframe/2fg072pftb',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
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

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://mercatus.wistia.com/medias/0jf8bzrj13',
    'https://mercatus.wistia.com/medias/0jf8bzrj13',
  ],
  [
    'http://mercatus.wistia.com/medias/0jf8bzrj13?wvideo=0jf8bzrj13',
    'https://mercatus.wistia.com/medias/0jf8bzrj13',
  ],
]

describe('wistia', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(wistia, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(wistia.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(wistia, [value, expected], false)
  })

  it('should build the embed of a channel', () => {
    const value = { channelId: 'sapab9p6qd' }
    const expected = 'https://fast.wistia.net/embed/channel/sapab9p6qd'

    expect(wistia.buildUrl('channel', value)).toBe(expected)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(wistia.getPageUrl(value)).toBe(expected)
  })

  describe('an account the caller passes', () => {
    it('should build the page of a media player under that account', () => {
      const value = 'https://fast.wistia.net/embed/iframe/0jf8bzrj13'
      const pageOptions = { values: { account: 'mercatus' } }
      const expected = 'https://mercatus.wistia.com/medias/0jf8bzrj13'

      expect(wistia.getPageUrl(value, pageOptions)).toBe(expected)
    })

    it('should keep the account a media page already names', () => {
      const value = 'https://mercatus.wistia.com/medias/0jf8bzrj13'
      const pageOptions = { values: { account: 'firstpromoter' } }
      const expected = 'https://mercatus.wistia.com/medias/0jf8bzrj13'

      expect(wistia.getPageUrl(value, pageOptions)).toBe(expected)
    })

    it('should build no page for a media player without one', () => {
      const value = 'https://fast.wistia.net/embed/iframe/0jf8bzrj13'

      expect(wistia.getPageUrl(value)).toBeUndefined()
    })
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(wistia, [value, key, params], true)
    })
  })
})
