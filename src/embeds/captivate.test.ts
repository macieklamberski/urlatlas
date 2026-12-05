import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { captivate } from './captivate.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://player.captivate.fm/episode/01234567-89ab-4cde-8f01-23456789abcd',
    'episode',
    { id: '01234567-89ab-4cde-8f01-23456789abcd' },
  ],
  [
    'https://player.captivate.fm/show/01234567-89ab-4cde-8f01-23456789abcd',
    'show',
    { id: '01234567-89ab-4cde-8f01-23456789abcd' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://player.captivate.fm/episode/db5bc483-785d-4c8c-9f7b-c0ff2fab72e6/',
    'episode',
    { id: 'db5bc483-785d-4c8c-9f7b-c0ff2fab72e6' },
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://player.captivate.fm/episode/da911323-a816-4e01-96cc-047abe51c62f/#?secret=nkygyFAPpV',
    'https://player.captivate.fm/episode/da911323-a816-4e01-96cc-047abe51c62f',
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://player.captivate.fm/episode/some-episode',
  'https://player.captivate.fm/collection/01234567-89ab-4cde-8f01-23456789abcd',
  'https://player.captivate.fm/media/01234567-89ab-4cde-8f01-23456789abcd/episode.mp3',
  'https://myshow.captivate.fm/episode/01234567-89ab-4cde-8f01-23456789abcd',
]

describe('captivate', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(captivate, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(captivate.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(captivate, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(captivate, [value, expected], true)
    })
  })

  it('should build the player of an episode', () => {
    const value = { id: '01234567-89ab-4cde-8f01-23456789abcd' }
    const expected = 'https://player.captivate.fm/episode/01234567-89ab-4cde-8f01-23456789abcd'

    expect(captivate.buildUrl('episode', value)).toBe(expected)
  })

  it('should return undefined for an id that is no uuid', () => {
    const value = { id: 'some-episode' }

    expect(captivate.buildUrl('show', value)).toBeUndefined()
  })
})
