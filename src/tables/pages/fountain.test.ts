import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { fountain } from './fountain.js'

const pageCases: Array<PageCase> = [
  ['https://fountain.fm/', 'home', {}],
  ['https://fountain.fm/show/VSvwKNDt7TSAu5dlv9Gf', 'show', { showId: 'VSvwKNDt7TSAu5dlv9Gf' }],
  ['https://fountain.fm/album/VSvwKNDt7TSAu5dlv9Gf', 'album', { albumId: 'VSvwKNDt7TSAu5dlv9Gf' }],
  [
    'https://fountain.fm/episode/VSvwKNDt7TSAu5dlv9Gf',
    'episode',
    { episodeId: 'VSvwKNDt7TSAu5dlv9Gf' },
  ],
  [
    'https://play.fountain.fm/show/VSvwKNDt7TSAu5dlv9Gf',
    'show',
    { showId: 'VSvwKNDt7TSAu5dlv9Gf' },
  ],
  [
    'https://play.fountain.fm/album/VSvwKNDt7TSAu5dlv9Gf',
    'album',
    { albumId: 'VSvwKNDt7TSAu5dlv9Gf' },
  ],
  [
    'https://play.fountain.fm/episode/VSvwKNDt7TSAu5dlv9Gf',
    'episode',
    { episodeId: 'VSvwKNDt7TSAu5dlv9Gf' },
  ],
  [
    'https://play.fountain.fm/app/show/VSvwKNDt7TSAu5dlv9Gf',
    'show',
    { showId: 'VSvwKNDt7TSAu5dlv9Gf' },
  ],
  [
    'https://play.fountain.fm/app/album/VSvwKNDt7TSAu5dlv9Gf',
    'album',
    { albumId: 'VSvwKNDt7TSAu5dlv9Gf' },
  ],
  [
    'https://play.fountain.fm/app/episode/VSvwKNDt7TSAu5dlv9Gf',
    'episode',
    { episodeId: 'VSvwKNDt7TSAu5dlv9Gf' },
  ],
  ['https://feeds.fountain.fm/ylgvsFf522XXRkr3hiMw', 'home', { podcastId: 'ylgvsFf522XXRkr3hiMw' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://fountain.fm/show/VSvwKNDt7TSAu5dlv9Gf/', 'show', { showId: 'VSvwKNDt7TSAu5dlv9Gf' }],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://play.fountain.fm/show/VSvwKNDt7TSAu5dlv9Gf',
    'https://fountain.fm/show/VSvwKNDt7TSAu5dlv9Gf',
  ],
  [
    'https://play.fountain.fm/album/VSvwKNDt7TSAu5dlv9Gf',
    'https://fountain.fm/album/VSvwKNDt7TSAu5dlv9Gf',
  ],
  [
    'https://play.fountain.fm/episode/VSvwKNDt7TSAu5dlv9Gf',
    'https://fountain.fm/episode/VSvwKNDt7TSAu5dlv9Gf',
  ],
  [
    'https://play.fountain.fm/app/show/VSvwKNDt7TSAu5dlv9Gf',
    'https://fountain.fm/show/VSvwKNDt7TSAu5dlv9Gf',
  ],
  [
    'https://play.fountain.fm/app/album/VSvwKNDt7TSAu5dlv9Gf',
    'https://fountain.fm/album/VSvwKNDt7TSAu5dlv9Gf',
  ],
  [
    'https://play.fountain.fm/app/episode/VSvwKNDt7TSAu5dlv9Gf',
    'https://fountain.fm/episode/VSvwKNDt7TSAu5dlv9Gf',
  ],
  ['https://feeds.fountain.fm/ylgvsFf522XXRkr3hiMw', 'https://fountain.fm/'],
]

describe('fountain', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(fountain, [value, key, params], false)
  })

  it('should return undefined for a show address that holds a feed url', () => {
    const value = 'https://fountain.fm/show/https:/feeds.example.com/2345.rss'

    expect(fountain.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(fountain, [value, key, params], true)
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(fountain.getMainUrl(value)).toBe(expected)
  })
})
