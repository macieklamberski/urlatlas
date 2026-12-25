import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { webtoons } from './webtoons.js'

const pageCases: Array<PageCase> = [
  [
    'https://www.webtoons.com/en/fantasy/example-series/list?title_no=95',
    'series',
    {
      host: 'www.webtoons.com',
      language: 'en',
      genre: 'fantasy',
      name: 'example-series',
      titleNo: '95',
      scheme: 'https',
    },
  ],
  [
    'https://www.webtoons.com/en/fantasy/example-series/episode-1/viewer?title_no=95&episode_no=1',
    'series',
    {
      host: 'www.webtoons.com',
      language: 'en',
      genre: 'fantasy',
      name: 'example-series',
      episode: 'episode-1',
      titleNo: '95',
      episodeNo: '1',
      scheme: 'https',
    },
  ],
  [
    'https://www.webtoons.com/es/canvas/example-series/list?title_no=803012',
    'canvas',
    {
      host: 'www.webtoons.com',
      language: 'es',
      name: 'example-series',
      titleNo: '803012',
      scheme: 'https',
    },
  ],
  [
    'https://www.webtoons.com/en/canvas/example-series/episode-1/viewer?title_no=803012&episode_no=1',
    'canvas',
    {
      host: 'www.webtoons.com',
      language: 'en',
      name: 'example-series',
      episode: 'episode-1',
      titleNo: '803012',
      episodeNo: '1',
      scheme: 'https',
    },
  ],
  [
    'https://www.webtoons.com/ja/action/example-series/list?title_no=11058',
    'series',
    {
      host: 'www.webtoons.com',
      language: 'ja',
      genre: 'action',
      name: 'example-series',
      titleNo: '11058',
      scheme: 'https',
    },
  ],
  [
    'https://m.webtoons.com/en/fantasy/example-series/list?title_no=95',
    'series',
    {
      host: 'm.webtoons.com',
      language: 'en',
      genre: 'fantasy',
      name: 'example-series',
      titleNo: '95',
      scheme: 'https',
    },
  ],
  [
    'https://www.webtoons.com/en/canvas/example-series/list?title_no=803012',
    'canvas',
    {
      host: 'www.webtoons.com',
      language: 'en',
      name: 'example-series',
      titleNo: '803012',
      scheme: 'https',
    },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://www.webtoons.com/en/fantasy/example-series/list/?title_no=95',
    'series',
    {
      host: 'www.webtoons.com',
      language: 'en',
      genre: 'fantasy',
      name: 'example-series',
      titleNo: '95',
      scheme: 'https',
    },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.webtoons.com/xx/fantasy/example-series/list?title_no=95',
  'https://www.webtoons.com/en/fantasy/example-series/list',
  'https://www.webtoons.com/en/fantasy/example-series/list?title_no=abc',
  'https://www.webtoons.com/en/genres/fantasy',
  'https://www.webtoons.com/en/',
  'https://example.com/en/fantasy/example-series/list?title_no=95',
]

describe('webtoons', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(webtoons, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(webtoons.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://www.webtoons.com/en/fantasy/example-series/List?title_no=95'
    const page = webtoons.readUrl(value)

    expect(page?.key).toBe('series')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(webtoons, [value, key, params], true)
    })
  })
})
