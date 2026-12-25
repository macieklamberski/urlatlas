import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectSchemeRead } from '../../platforms/cases.js'
import { hatenaFotolife } from './hatenaFotolife.js'

const pageCases: Array<PageCase> = [
  ['https://f.hatena.ne.jp/userlist', 'userlist', {}],
  ['https://f.hatena.ne.jp/model/Example%20Camera', 'site-model', { model: 'Example Camera' }],
  ['https://f.hatena.ne.jp/focallength/14.30', 'focal-length', { focalLength: '14.30' }],
  ['https://f.hatena.ne.jp/fotocolor/wg', 'color', { color: 'wg' }],
  ['https://f.hatena.ne.jp/model', 'user', { username: 'model' }],
  [
    'https://f.hatena.ne.jp/dave%2Dlens/t/%E3%82%BF%E3%82%A4%E3%83%88%E3%83%AB',
    'tag',
    { username: 'dave-lens', tag: 'タイトル' },
  ],
  ['https://f.hatena.ne.jp/alice_photos/t', 'user', { username: 'alice_photos' }],
  ['https://f.hatena.ne.jp/alice_photos/t/', 'user', { username: 'alice_photos' }],
  ['https://f.hatena.ne.jp/alice_photos/favorite', 'favorite', { username: 'alice_photos' }],
  ['https://f.hatena.ne.jp/alice_photos/starfriends', 'star-friends', { username: 'alice_photos' }],
  ['https://f.hatena.ne.jp/alice_photos/rss/', 'user', { username: 'alice_photos' }],
  [
    'https://f.hatena.ne.jp/alice_photos/trip/',
    'folder',
    { username: 'alice_photos', folder: 'trip' },
  ],
  [
    'https://f.hatena.ne.jp/alice_photos/trip/rss',
    'folder',
    { username: 'alice_photos', folder: 'trip' },
  ],
  ['https://f.hatena.ne.jp/alice_photos/trip', 'user', { username: 'alice_photos' }],
  ['https://f.hatena.ne.jp/alice_photos/20201010101010/', 'user', { username: 'alice_photos' }],
  [
    'https://f.hatena.ne.jp/alice_photos/?model=DMC%2DGX7MK2',
    'model',
    { username: 'alice_photos', model: 'DMC-GX7MK2' },
  ],
  ['https://f.hatena.ne.jp/alice/anime/rss/', 'folder', { username: 'alice', folder: 'anime' }],
  ['https://f.hatena.ne.jp/alice_photos/', 'user', { username: 'alice_photos' }],
  [
    'https://f.hatena.ne.jp/alice/rss?model=iPhone+12+Pro+Max',
    'model',
    { username: 'alice', model: 'iPhone 12 Pro Max' },
  ],
  [
    'https://f.hatena.ne.jp/alice/rss?model=FinePixViewer%20Lite%20Ver.4.2',
    'model',
    { username: 'alice', model: 'FinePixViewer Lite Ver.4.2' },
  ],
  [
    'https://f.hatena.ne.jp/carolshots/rss?model=SC%2D04F',
    'model',
    { username: 'carolshots', model: 'SC-04F' },
  ],
  ['https://f.hatena.ne.jp/alice_photos/20201010101010', 'user', { username: 'alice_photos' }],
  ['https://f.hatena.ne.jp/alice-/starfriends', 'star-friends', { username: 'alice-' }],
]

const refusedPageValues: Array<string> = [
  'https://f.hatena.ne.jp/123abc/',
  'https://f.hatena.ne.jp/',
  'https://d.hatena.ne.jp/alice_photos/',
  'https://example.com/alice/',
  'not-a-url',
  'https://f.hatena.ne.jp/favicon.ico',
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://f.hatena.ne.jp/alice/rss', 'https://f.hatena.ne.jp/alice/'],
  ['https://f.hatena.ne.jp/alice/rss/', 'https://f.hatena.ne.jp/alice/'],
  ['https://f.hatena.ne.jp/alice/anime/rss', 'https://f.hatena.ne.jp/alice/anime/'],
  ['https://f.hatena.ne.jp/alice/rss?model=SC-04F', 'https://f.hatena.ne.jp/alice/?model=SC-04F'],
  ['https://f.hatena.ne.jp/alice/rss/?model=SC-04F', 'https://f.hatena.ne.jp/alice/?model=SC-04F'],
]

describe('hatenaFotolife', () => {
  it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
    expectMainUrl(hatenaFotolife, [value, expected], false)
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://f.hatena.ne.jp/alice/Favorite'
    const page = hatenaFotolife.readUrl(value)

    expect(page?.key).toBe('favorite')
    expect(page?.isLenientMatch).toBe(true)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(hatenaFotolife, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(hatenaFotolife.readUrl(value)).toBeUndefined()
  })
})
