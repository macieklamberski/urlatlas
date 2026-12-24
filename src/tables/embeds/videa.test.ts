import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { videa } from './videa.js'

const embedCases: Array<EmbedCase> = [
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

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://www.videa.hu/player?v=RJiqVlMkla4Ckqf3', 'video', { id: 'RJiqVlMkla4Ckqf3' }],
]

const refusedEmbedValues: Array<string> = [
  'https://videa.hu/player?start=120',
  'https://videa.hu/player/?v=RJiqVlMkla4Ckqf3',
  'https://videa.hu/PLAYER?v=RJiqVlMkla4Ckqf3',
  'https://videa.hu/x/player?v=RJiqVlMkla4Ckqf3',
  'https://video5.videa.hu/static/w480p/8.3805899.2579076.1.0.385.385?md5=9o58npU0Q',
  'https://evil.test/player?v=RJiqVlMkla4Ckqf3',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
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

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.videa.hu/player?v=RJiqVlMkla4Ckqf3', 'https://videa.hu/player?v=RJiqVlMkla4Ckqf3'],
]

describe('videa', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(videa, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(videa.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(videa, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(videa, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(videa, [value, expected], true)
    })
  })
})
