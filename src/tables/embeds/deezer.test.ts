import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { deezer } from './deezer.js'

const embedCases: Array<EmbedCase> = [
  ['https://widget.deezer.com/widget/dark/track/3135556', 'track', { id: '3135556' }],
  ['https://widget.deezer.com/widget/light/album/75337', 'album', { theme: 'light', id: '75337' }],
  ['https://widget.deezer.com/widget/dark/playlist/57888101', 'playlist', { id: '57888101' }],
  ['https://widget.deezer.com/widget/dark/episode/494190077', 'episode', { id: '494190077' }],
  ['https://widget.deezer.com/widget/dark/show/32049', 'show', { id: '32049' }],
  ['https://www.deezer.com/plugins/player?type=tracks&id=3135556', 'track', { id: '3135556' }],
  ['https://www.deezer.com/plugins/player?type=podcast&id=32049', 'show', { id: '32049' }],
  [
    'https://www.deezer.com/plugins/player?type=episodes&id=494190077',
    'episode',
    { id: '494190077' },
  ],
  [
    'https://www.deezer.com/fr/plugins/player?type=playlist&id=57888101',
    'playlist',
    { language: 'fr', id: '57888101' },
  ],
  ['https://www.deezer.com/embedded/small-widget-v2.swf?idSong=293366', 'track', { id: '293366' }],
  ['https://www.deezer.com/swf/singlePlayer.swf?idSong=1113961', 'track', { id: '1113961' }],
  ['https://www.deezer.com/embedded/widget.swf?path=11969917', 'playlist', { id: '11969917' }],
  ['https://www.deezer.com/embed/player?pid=57888101', 'playlist', { id: '57888101' }],
  ['https://www.deezer.com/fr/track/3135556', 'track', { id: '3135556' }],
  ['https://www.deezer.com/fr/album/75337', 'album', { id: '75337' }],
  ['https://www.deezer.com/fr/playlist/57888101', 'playlist', { id: '57888101' }],
  ['https://www.deezer.com/fr/episode/494190077', 'episode', { id: '494190077' }],
  ['https://www.deezer.com/fr/show/32049', 'show', { id: '32049' }],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://widget.deezer.com/widget/dark/track/3135556/', 'track', { id: '3135556' }],
  ['https://widget.deezer.com/widget/dark/Playlist/57888101', 'playlist', { id: '57888101' }],
  ['https://deezer.com/plugins/player?type=album&id=75337', 'album', { id: '75337' }],
]

const refusedEmbedValues: Array<string> = [
  'https://www.deezer.com/fr/the-beatles',
  'https://www.deezer.com/fr/artist/27',
  'https://www.deezer.com/the-beatles/album/75337',
  'https://link.deezer.com/s/33aBcDeF',
  'https://widget.deezer.com/widget/dark/artist/27',
  'https://widget.deezer.com/widget/dark/toString/3135556',
  'https://widget.deezer.com/widget/dark/track/harder-better',
  'https://www.deezer.com/plugins/player?type=artist&id=27',
  'https://www.deezer.com/embedded/small-widget-v2.swf?colorBackground=0x009074',
  'https://www.deezer.com/embedded/x-small-widget.swf?idSong=293366',
  'https://www.deezer.com/embedded/small-widget.swf.xml?idSong=293366',
  'https://evil.test/widget/dark/track/3135556',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://widget.deezer.com/widget/auto/album/75337',
    'https://widget.deezer.com/widget/dark/album/75337',
  ],
  [
    'https://widget.deezer.com/widget/dark/track/3135556?autoplay=1',
    'https://widget.deezer.com/widget/dark/track/3135556',
  ],
  [
    'https://www.deezer.com/plugins/player?format=classic&autoplay=false&playlist=false&width=635&height=80&color=1990DB&layout=dark&size=medium&type=album&id=75337&app_id=1',
    'https://widget.deezer.com/widget/dark/album/75337',
  ],
  [
    'https://www.deezer.com/plugins/player?type=podcast&id=32049&app_id=1',
    'https://widget.deezer.com/widget/dark/show/32049',
  ],
  [
    'https://www.deezer.com/us/plugins/player?type=playlist&id=57888101&app_id=1',
    'https://widget.deezer.com/widget/dark/playlist/57888101',
  ],
  [
    'https://www.deezer.com/embedded/small-widget-v2.swf?idSong=293366&colorBackground=0x009074&autoplay=0',
    'https://widget.deezer.com/widget/dark/track/293366',
  ],
  [
    'https://www.deezer.com/embed/player?pid=57888101&ap=0&ln=fr&sl=1',
    'https://widget.deezer.com/widget/dark/playlist/57888101',
  ],
  [
    'https://www.deezer.com/us/playlist/57888101',
    'https://widget.deezer.com/widget/dark/playlist/57888101',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://widget.deezer.com/widget/dark/Playlist/57888101',
    'https://widget.deezer.com/widget/dark/playlist/57888101',
  ],
  [
    'https://deezer.com/plugins/player?type=tracks&id=3135556',
    'https://widget.deezer.com/widget/dark/track/3135556',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  ['https://widget.deezer.com/widget/dark/track/3135556', 'https://www.deezer.com/track/3135556'],
  ['https://widget.deezer.com/widget/light/album/75337', 'https://www.deezer.com/album/75337'],
  [
    'https://widget.deezer.com/widget/purple/playlist/57888101',
    'https://www.deezer.com/playlist/57888101',
  ],
  [
    'https://www.deezer.com/plugins/player?type=episodes&id=526673645',
    'https://www.deezer.com/episode/526673645',
  ],
  [
    'https://www.deezer.com/plugins/player?type=podcast&id=32049',
    'https://www.deezer.com/show/32049',
  ],
  ['https://www.deezer.com/fr/album/75337', 'https://www.deezer.com/album/75337'],
]

describe('deezer', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(deezer, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(deezer.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(deezer, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(deezer.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(deezer, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(deezer, [value, expected], true)
    })
  })
})
