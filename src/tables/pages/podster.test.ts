import { describe, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { podster } from './podster.js'

const pageCases: Array<PageCase> = [
  [
    'https://podster.fm/podcasts/102458/playlists/1232',
    'podcast',
    { podcastId: '102458', playlistId: '1232', scheme: 'https' },
  ],
  [
    'https://podster.fm/podcasts/silverfoxproject/playlists/1232',
    'podcast',
    { podcast: 'silverfoxproject', scheme: 'https' },
  ],
  ['https://podster.fm/podcasts/motosreda', 'podcast', { podcast: 'motosreda', scheme: 'https' }],
  ['https://podster.fm/p/motosreda', 'podcast', { podcast: 'motosreda', scheme: 'https' }],
  ['https://motosreda.podster.fm/', 'podcast', { podcast: 'motosreda', scheme: 'https' }],
  ['https://motosreda.podster.fm/12', 'podcast', { podcast: 'motosreda', scheme: 'https' }],
  ['https://podster.fm/', 'home', { scheme: 'https' }],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://www.podster.fm/podcasts/motosreda',
    'podcast',
    { podcast: 'motosreda', scheme: 'https' },
  ],
  ['https://podster.fm/Podcasts/motosreda', 'podcast', { podcast: 'motosreda', scheme: 'https' }],
]

describe('podster', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(podster, [value, key, params], false)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(podster, [value, key, params], true)
    })
  })
})
