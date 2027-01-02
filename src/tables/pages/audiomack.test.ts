import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { audiomack } from './audiomack.js'

const pageCases: Array<PageCase> = [
  ['https://audiomack.com/neverglowmusic', 'artist', { artist: 'neverglowmusic', scheme: 'https' }],
  [
    'https://audiomack.com/neverglowmusic/songs',
    'artist',
    { artist: 'neverglowmusic', scheme: 'https' },
  ],
  [
    'https://audiomack.com/neverglowmusic/song/glow',
    'artist',
    { artist: 'neverglowmusic', scheme: 'https' },
  ],
  [
    'https://audiomack.com/artist/neverglowmusic',
    'artist',
    { artist: 'neverglowmusic', scheme: 'https' },
  ],
  [
    'https://audiomack.com/artist/neverglowmusic/feed',
    'artist',
    { artist: 'neverglowmusic', scheme: 'https' },
  ],
  [
    'https://audiomack.com/rss/neverglowmusic/podcast.rss',
    'artist',
    { artist: 'neverglowmusic', scheme: 'https' },
  ],
  [
    'https://audiomack.com/song/neverglowmusic/wonderwall',
    'artist',
    { artist: 'neverglowmusic', scheme: 'https' },
  ],
  [
    'https://audiomack.com/album/neverglowmusic/wonderwall',
    'artist',
    { artist: 'neverglowmusic', scheme: 'https' },
  ],
  [
    'https://audiomack.com/playlist/neverglowmusic/wonderwall',
    'artist',
    { artist: 'neverglowmusic', scheme: 'https' },
  ],
  [
    'https://audiomack.com/embed/song/neverglowmusic/wonderwall',
    'artist',
    { artist: 'neverglowmusic', scheme: 'https' },
  ],
  [
    'https://audiomack.com/embed/album/neverglowmusic/wonderwall',
    'artist',
    { artist: 'neverglowmusic', scheme: 'https' },
  ],
  [
    'https://audiomack.com/embed/playlist/neverglowmusic/wonderwall',
    'artist',
    { artist: 'neverglowmusic', scheme: 'https' },
  ],
  [
    'https://audiomack.com/embed/neverglowmusic/song/wonderwall',
    'artist',
    { artist: 'neverglowmusic', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://audiomack.com/neverglowmusic/',
    'artist',
    { artist: 'neverglowmusic', scheme: 'https' },
  ],
]

const unreadUrls = ['https://audiomack.com/']

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://audiomack.com/rss/neverglowmusic/podcast.rss', 'https://audiomack.com/neverglowmusic'],
  ['https://audiomack.com/artist/neverglowmusic', 'https://audiomack.com/neverglowmusic'],
  ['https://audiomack.com/song/neverglowmusic/wonderwall', 'https://audiomack.com/neverglowmusic'],
]

const edgePageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://audiomack.com/9SPORTS', 'https://audiomack.com/9sports'],
]

describe('audiomack', () => {
  describe('readUrl', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(audiomack, [value, key, params], false)
    })

    it.each(unreadUrls)('should return undefined for %s', (value) => {
      expect(audiomack.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(audiomack, [value, key, params], true)
      })
    })
  })

  describe('getMainUrl', () => {
    it.each(pageMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainUrl(audiomack, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgePageMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainUrl(audiomack, [value, expected], true)
      })
    })
  })
})
