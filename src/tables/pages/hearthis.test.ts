import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead, expectSchemeRead } from '../../platforms/cases.js'
import { hearthis } from './hearthis.js'

const pageCases: Array<PageCase> = [
  ['https://hearthis.at/', 'home', { scheme: 'https' }],
  ['https://hearthis.at/set/12345-67890/', 'set', { setId: '12345-67890', scheme: 'https' }],
  ['https://hearthis.at/djname/', 'profile', { username: 'djname' }],
  ['https://hearthis.at/alice-smith', 'profile', { username: 'alice-smith' }],
  ['https://hearthis.at/alice-smith/some-track', 'profile', { username: 'alice-smith' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.hearthis.at/user', 'profile', { username: 'user' }],
]

const refusedPageValues: Array<string> = ['https://example.com/', 'https://example.com']

const feedPageCases: Array<PageCase> = [
  ['https://hearthis.at/new_tracks.rss', 'home', { scheme: 'https' }],
  ['https://hearthis.at/alice/podcast/', 'profile', { username: 'alice', scheme: 'https' }],
  ['https://hearthis.at/alice/podcast.xml', 'profile', { username: 'alice', scheme: 'https' }],
  ['https://hearthis.at/alice/rss/', 'profile', { username: 'alice', scheme: 'https' }],
  [
    'https://hearthis.at/set/12345-67890/podcast/',
    'set',
    { setId: '12345-67890', scheme: 'https' },
  ],
  [
    'https://hearthis.at/set/12345-67890/podcast/feed/',
    'set',
    {
      setId: '12345-67890',
      spelling: 'feed',
      scheme: 'https',
    },
  ],
  [
    'https://hearthis.at/new_tracks.rss/',
    'home',
    {
      scheme: 'https',
    },
  ],
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://hearthis.at/new_tracks.rss', 'https://hearthis.at/'],
  ['https://hearthis.at/alice/podcast/', 'https://hearthis.at/alice'],
  ['https://hearthis.at/alice/podcast.xml', 'https://hearthis.at/alice'],
  ['https://hearthis.at/alice/rss/', 'https://hearthis.at/alice'],
  ['https://hearthis.at/set/12345-67890/podcast/', 'https://hearthis.at/set/12345-67890'],
  ['https://hearthis.at/set/12345-67890/podcast/feed/', 'https://hearthis.at/set/12345-67890'],
  ['https://hearthis.at/new_tracks.rss/', 'https://hearthis.at/'],
  ['https://hearthis.at/alice/podcast/?limit=500', 'https://hearthis.at/alice'],
]

describe('hearthis', () => {
  it.each(feedPageCases)('should read the feed %s as the %s page', (value, key, params) => {
    expectRead(hearthis, [value, key, params], false)
  })

  it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
    expectMainUrl(hearthis, [value, expected], false)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(hearthis, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(hearthis.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(hearthis, [value, key, params], true)
    })
  })
})
