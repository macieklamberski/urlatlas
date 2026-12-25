import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead, expectSchemeRead } from '../../platforms/cases.js'
import { omnystudio } from './omnystudio.js'

const pageCases: Array<PageCase> = [
  ['https://omny.fm/shows/example-show', 'show', { show: 'example-show' }],
  [
    'https://omny.fm/shows/example-show/playlists/example-playlist',
    'playlist',
    { show: 'example-show', playlist: 'example-playlist' },
  ],
  ['https://omny.fm/shows/example-show/playlists/podcast', 'show', { show: 'example-show' }],
  ['https://omny.fm/shows/example-show/playlists', 'show', { show: 'example-show' }],
  ['https://omny.fm/shows/example-show/an-episode', 'show', { show: 'example-show' }],
  ['http://omny.fm/shows/example-show', 'show', { show: 'example-show' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.omny.fm/shows/example-show', 'show', { show: 'example-show' }],
]

const refusedPageValues: Array<string> = [
  'https://omny.fm/',
  'https://example.com/shows/example-show',
]

const feedPageCases: Array<PageCase> = [
  [
    'https://omny.fm/shows/example-show/playlists/podcast.rss',
    'show',
    { show: 'example-show', scheme: 'https' },
  ],
  [
    'https://omny.fm/shows/example-show/playlists/highlights.rss',
    'playlist',
    {
      show: 'example-show',
      playlist: 'highlights',
      scheme: 'https',
    },
  ],
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://omny.fm/shows/example-show/playlists/podcast.rss',
    'https://omny.fm/shows/example-show/playlists/podcast',
  ],
  [
    'https://omny.fm/shows/example-show/playlists/highlights.rss',
    'https://omny.fm/shows/example-show/playlists/highlights',
  ],
  [
    'https://omny.fm/shows/example-show/playlists/podcast.rss?accessToken=example',
    'https://omny.fm/shows/example-show/playlists/podcast',
  ],
  [
    'https://omny.fm/shows/example-show/playlists/highlights.rss?accessToken=example',
    'https://omny.fm/shows/example-show/playlists/highlights',
  ],
]

describe('omnystudio', () => {
  it.each(feedPageCases)('should read the feed %s as the %s page', (value, key, params) => {
    expectRead(omnystudio, [value, key, params], false)
  })

  it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
    expectMainUrl(omnystudio, [value, expected], false)
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://omny.fm/Shows/example-show'
    const expected = 'show'
    const page = omnystudio.readUrl(value)

    expect(page?.key).toBe(expected)
    expect(page?.isLenientMatch).toBe(true)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(omnystudio, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(omnystudio.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(omnystudio, [value, key, params], true)
    })
  })
})
