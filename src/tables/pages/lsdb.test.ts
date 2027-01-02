import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { lsdb } from './lsdb.js'

const pageCases: Array<PageCase> = [
  ['https://lsdb.eu/events/view/103929', 'event', { eventId: '103929', scheme: 'https' }],
  [
    'https://lsdb.eu/events/view/103929/supremacy-2024',
    'event',
    { eventId: '103929', host: 'lsdb.eu', scheme: 'https' },
  ],
  [
    'https://lsdb.eu/events/view/103929.rss',
    'event',
    { eventId: '103929', host: 'lsdb.eu', scheme: 'https' },
  ],
  [
    'https://lsdb.nl/events/view/103929',
    'event',
    { eventId: '103929', host: 'lsdb.nl', scheme: 'https' },
  ],
  [
    'https://lsdb.nl/events/view/103929.rss',
    'event',
    { eventId: '103929', host: 'lsdb.nl', scheme: 'https' },
  ],
  ['https://lsdb.eu/artists/view/1', 'artist', { artistId: '1', scheme: 'https' }],
  [
    'https://lsdb.eu/artists/view/1?sort=id&direction=desc',
    'artist',
    { artistId: '1', scheme: 'https' },
  ],
  ['https://lsdb.nl/artists/view/1', 'artist', { artistId: '1', host: 'lsdb.nl', scheme: 'https' }],
  [
    'https://lsdb.eu/artists/view/1.rss',
    'artist',
    { artistId: '1', host: 'lsdb.eu', scheme: 'https' },
  ],
  ['https://lsdb.eu/livesets', 'livesets', { scheme: 'https' }],
  ['https://lsdb.eu/livesets?page=2', 'livesets', { scheme: 'https' }],
  ['https://lsdb.nl/livesets', 'livesets', { host: 'lsdb.nl', scheme: 'https' }],
  ['https://lsdb.eu/livesets.rss', 'livesets', { host: 'lsdb.eu', scheme: 'https' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://lsdb.eu/livesets/', 'livesets', { scheme: 'https' }],
]

const unreadUrls = ['https://lsdb.eu/', 'https://lsdb.eu/set/258413/example-set']

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://lsdb.nl/events/view/103929.rss', 'https://lsdb.eu/events/view/103929'],
  ['https://lsdb.nl/artists/view/1.rss', 'https://lsdb.eu/artists/view/1'],
  ['https://lsdb.eu/livesets.rss', 'https://lsdb.eu/livesets'],
]

describe('lsdb', () => {
  describe('readUrl', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(lsdb, [value, key, params], false)
    })

    it.each(unreadUrls)('should return undefined for %s', (value) => {
      expect(lsdb.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(lsdb, [value, key, params], true)
      })
    })
  })

  describe('getMainUrl', () => {
    it.each(pageMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainUrl(lsdb, [value, expected], false)
    })
  })
})
