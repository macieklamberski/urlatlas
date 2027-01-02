import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { ocremix } from './ocremix.js'

const pageCases: Array<PageCase> = [
  ['https://ocremix.org/', 'home', {}],
  ['https://ocremix.org/artist/1/yuzo-koshiro', 'artist', { artistId: '1', slug: 'yuzo-koshiro' }],
  [
    'https://ocremix.org/artist/1/yuzo-koshiro/rss/remixes',
    'artist',
    { artistId: '1', slug: 'yuzo-koshiro' },
  ],
  [
    'https://ocremix.org/artist/1/yuzo-koshiro/games',
    'artist',
    { artistId: '1', slug: 'yuzo-koshiro' },
  ],
  ['https://ocremix.org/torrents', 'torrents', {}],
  ['https://ocremix.org/torrents/rss', 'torrents', {}],
  ['https://ocremix.org/game/95/streets-of-rage-gen', 'home', {}],
  ['https://ocremix.org/feeds/ten20/', 'home', {}],
]

const edgePageCases: Array<PageCase> = [
  ['https://ocremix.org/artist/1/yuzo-koshiro/', 'artist', { artistId: '1', slug: 'yuzo-koshiro' }],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://ocremix.org/artist/1/yuzo-koshiro/rss/remixes',
    'https://ocremix.org/artist/1/yuzo-koshiro',
  ],
  ['https://ocremix.org/torrents/rss', 'https://ocremix.org/torrents'],
  ['https://ocremix.org/feeds/ten20/', 'https://ocremix.org/'],
]

describe('ocremix', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(ocremix, [value, key, params], false)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(ocremix, [value, key, params], true)
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(ocremix.getMainUrl(value)).toBe(expected)
  })
})
