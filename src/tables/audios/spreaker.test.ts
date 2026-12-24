import { describe, expect, it } from 'bun:test'
import type { AudioCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { spreaker } from './spreaker.js'

const audioCases: Array<AudioCase> = [
  [
    'https://api.spreaker.com/v2/episodes/73938460/play.mp3',
    'episode',
    { scheme: 'https', episodeId: '73938460' },
  ],
  [
    'https://api.spreaker.com/download/episode/62330211/afsnit0_final.mp3',
    'episode',
    { scheme: 'https', episodeId: '62330211', fileName: 'afsnit0_final.mp3' },
  ],
]

const refusedAudioValues: Array<string> = [
  'https://api.spreaker.com/v2/episodes/latest/play.mp3',
  'https://www.spreaker.com/episode/73938460',
]

const audioMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://api.spreaker.com/download/episode/8847884/trp_2016_06_24.mp3',
    'https://api.spreaker.com/v2/episodes/8847884/play.mp3',
  ],
]

describe('spreaker', () => {
  it.each(audioCases)('should read %s as the %s audio', (value, key, params) => {
    expectRead(spreaker, [value, key, params], false)
  })

  it.each(refusedAudioValues)('should return undefined for %s', (value) => {
    expect(spreaker.readUrl(value)).toBeUndefined()
  })

  it.each(audioMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(spreaker, [value, expected], false)
  })

  it('should build the mp3 of an episode', () => {
    const values = { episodeId: '73938460' }
    const expected = 'https://api.spreaker.com/v2/episodes/73938460/play.mp3'

    expect(spreaker.buildUrl('episode', values)).toBe(expected)
  })
})
