import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectSchemeRead } from '../../platforms/cases.js'
import { deviantart } from './deviantart.js'

const pageCases: Array<PageCase> = [
  ['https://www.deviantart.com/alice', 'profile', { username: 'alice' }],
  ['https://www.deviantart.com/alice/', 'profile', { username: 'alice' }],
  ['https://www.deviantart.com/ArtistName', 'profile', { username: 'ArtistName' }],
  ['https://www.deviantart.com/x', 'profile', { username: 'x' }],
  ['https://www.deviantart.com/alice/gallery', 'profile', { username: 'alice' }],
  ['https://www.deviantart.com/alice/art/some-art-123', 'profile', { username: 'alice' }],
  [
    'https://backend.deviantart.com/rss.xml?type=deviation&q=by:alice%20sort:time%20meta:all',
    'profile',
    { username: 'alice', terms: 'sort:time meta:all' },
  ],
]

const edgePageCases: Array<PageCase> = [
  ['https://deviantart.com/alice', 'profile', { username: 'alice' }],
  ['https://deviantart.com/some_user-name', 'profile', { username: 'some_user-name' }],
  ['https://deviantart.com/alice/gallery/all', 'profile', { username: 'alice' }],
  [
    'https://deviantart.com/alice/gallery/123456/folder-name',
    'folder',
    { username: 'alice', folderId: '123456' },
  ],
  [
    'https://deviantart.com/alice/Gallery/123456/folder-name',
    'folder',
    { username: 'alice', folderId: '123456' },
  ],
  ['https://deviantart.com/alice/favourites', 'favourites', { username: 'alice' }],
  ['https://deviantart.com/alice/Favourites', 'favourites', { username: 'alice' }],
  ['https://deviantart.com/alice/journal', 'journal', { username: 'alice' }],
  ['https://deviantart.com/alice/Journal', 'journal', { username: 'alice' }],
  ['https://deviantart.com/alice/journal/some-post-slug', 'journal', { username: 'alice' }],
  ['https://deviantart.com/tag/photography', 'tag', { tag: 'photography' }],
  ['https://deviantart.com/Tag/photography', 'tag', { tag: 'photography' }],
  ['https://deviantart.com/tag/caf%C3%A9', 'tag', { tag: 'café' }],
  ['https://www.deviantart.com/Daily-Deviations/', 'dailyDeviations', {}],
  ['https://deviantart.com/daily-deviations', 'dailyDeviations', {}],
]

const refusedPageValues: Array<string> = [
  'https://www.deviantart.com/a.b',
  'https://www.deviantart.com',
  'https://www.deviantart.com/',
  'https://example.com/alice',
  'https://www.artstation.com/alice',
  'not-a-url',
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://backend.deviantart.com/rss.xml?q=by:alice', 'https://www.deviantart.com/alice'],
  [
    'https://backend.deviantart.com/rss.xml?q=by%3Aalice+sort%3Atime+meta%3Aall',
    'https://www.deviantart.com/alice',
  ],
  ['https://backend.deviantart.com/rss.xml?q=gallery:alice', 'https://www.deviantart.com/alice'],
  [
    'https://backend.deviantart.com/rss.xml?q=gallery:alice%20sort:time',
    'https://www.deviantart.com/alice',
  ],
  [
    'https://backend.deviantart.com/rss.xml?q=gallery:alice/12345',
    'https://www.deviantart.com/alice/gallery/12345',
  ],
  [
    'https://backend.deviantart.com/rss.xml?q=gallery%3Aalice%2F12345+sort%3Atime',
    'https://www.deviantart.com/alice/gallery/12345',
  ],
  [
    'https://backend.deviantart.com/rss.xml?q=favby:alice',
    'https://www.deviantart.com/alice/favourites',
  ],
  [
    'https://backend.deviantart.com/rss.xml?q=favby:alice%20sort:time',
    'https://www.deviantart.com/alice/favourites',
  ],
  [
    'https://backend.deviantart.com/rss.xml?q=favby:alice/12345',
    'https://www.deviantart.com/alice/favourites',
  ],
  [
    'https://backend.deviantart.com/rss.xml?q=favby:alice/12345%20sort:time',
    'https://www.deviantart.com/alice/favourites',
  ],
  [
    'https://backend.deviantart.com/rss.xml?type=journal&q=by:alice',
    'https://www.deviantart.com/alice/journal',
  ],
  [
    'https://backend.deviantart.com/rss.xml?type=journal&q=by:alice%20sort:time',
    'https://www.deviantart.com/alice/journal',
  ],
  [
    'https://backend.deviantart.com/rss.xml?q=tag:landscape',
    'https://www.deviantart.com/tag/landscape',
  ],
  [
    'https://backend.deviantart.com/rss.xml?q=tag:landscape%20sort:time',
    'https://www.deviantart.com/tag/landscape',
  ],
  [
    'https://backend.deviantart.com/rss.xml?q=special:dd',
    'https://www.deviantart.com/daily-deviations',
  ],
]

describe('deviantart', () => {
  it.each(feedPageMainUrlCases)(
    'should write the feed %s as the page it follows, %s',
    (value, expected) => {
      expectMainUrl(deviantart, [value, expected], false)
    },
  )

  it('should return undefined for the journal query that serves the Popular feed', () => {
    const value = 'https://backend.deviantart.com/rss.xml?q=journal:alice'

    expect(deviantart.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://deviantart.com/Tag/photography'
    const page = deviantart.readUrl(value)

    expect(page?.key).toBe('tag')
    expect(page?.isLenientMatch).toBe(true)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(deviantart, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(deviantart.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(deviantart, [value, key, params], true)
    })
  })
})
