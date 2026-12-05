import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { videa } from './videa.js'

const playerCases: Array<PlayerCase> = [
  ['https://videa.hu/player?v=SHLXcKsORfejnD1a', 'video', { id: 'SHLXcKsORfejnD1a' }],
  [
    'https://videa.hu/player?v=RJiqVlMkla4Ckqf3&start=120',
    'video',
    { id: 'RJiqVlMkla4Ckqf3', start: '120' },
  ],
  ['http://videa.hu/flvplayer.swf?v=C6rvO1ZfIkfLILrI', 'video', { id: 'C6rvO1ZfIkfLILrI' }],
  [
    'https://videa.hu/videok/vilaggazdasag/az-emberiseg-meg-fel-sem-RJiqVlMkla4Ckqf3',
    'video',
    {
      category: 'vilaggazdasag',
      slug: 'az-emberiseg-meg-fel-sem',
      id: 'RJiqVlMkla4Ckqf3',
    },
  ],
  [
    'https://videa.hu/videok/az-emberiseg-meg-fel-sem-RJiqVlMkla4Ckqf3',
    'video',
    { slug: 'az-emberiseg-meg-fel-sem', id: 'RJiqVlMkla4Ckqf3' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://www.videa.hu/player?v=RJiqVlMkla4Ckqf3', 'video', { id: 'RJiqVlMkla4Ckqf3' }],
]

const refusedPlayerValues: Array<string> = [
  'https://videa.hu/player?start=120',
  'https://videa.hu/player/?v=RJiqVlMkla4Ckqf3',
  'https://videa.hu/PLAYER?v=RJiqVlMkla4Ckqf3',
  'https://videa.hu/x/player?v=RJiqVlMkla4Ckqf3',
  'https://video5.videa.hu/static/w480p/8.3805899.2579076.1.0.385.385?md5=9o58npU0Q',
  'https://evil.test/player?v=RJiqVlMkla4Ckqf3',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://videa.hu/player?v=RJiqVlMkla4Ckqf3&start=120&autoplay=1&utm_source=feed',
    'https://videa.hu/player?v=RJiqVlMkla4Ckqf3&start=120',
  ],
  [
    'http://videa.hu/flvplayer.swf?v=C6rvO1ZfIkfLILrI',
    'https://videa.hu/player?v=C6rvO1ZfIkfLILrI',
  ],
  [
    'https://videa.hu/videok/vilaggazdasag/az-emberiseg-meg-fel-sem-RJiqVlMkla4Ckqf3',
    'https://videa.hu/player?v=RJiqVlMkla4Ckqf3',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://www.videa.hu/player?v=RJiqVlMkla4Ckqf3', 'https://videa.hu/player?v=RJiqVlMkla4Ckqf3'],
]

describe('videa', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(videa, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(videa.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(videa, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(videa, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(videa, [value, expected], true)
    })
  })
})
