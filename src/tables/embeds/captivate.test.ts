import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { captivate } from './captivate.js'

const embedCases: Array<EmbedCase> = [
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
  [
    'https://player.captivate.fm/collection/569fd388-919d-46a2-8288-6de8af265996',
    'collection',
    { id: '569fd388-919d-46a2-8288-6de8af265996' },
  ],
  [
    'https://player.captivate.fm/show/f9624de6-8b39-46cc-a055-1728d67a2734/latest',
    'latest-episode',
    { id: 'f9624de6-8b39-46cc-a055-1728d67a2734' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://player.captivate.fm/episode/db5bc483-785d-4c8c-9f7b-c0ff2fab72e6/',
    'episode',
    { id: 'db5bc483-785d-4c8c-9f7b-c0ff2fab72e6' },
  ],
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://player.captivate.fm/episode/da911323-a816-4e01-96cc-047abe51c62f?utm_source=newsletter',
    'https://player.captivate.fm/episode/da911323-a816-4e01-96cc-047abe51c62f',
  ],
  [
    'https://player.captivate.fm/show/01234567-89ab-4cde-8f01-23456789abcd?utm_source=newsletter',
    'https://player.captivate.fm/show/01234567-89ab-4cde-8f01-23456789abcd',
  ],
  [
    'https://player.captivate.fm/episode/da911323-a816-4e01-96cc-047abe51c62f?t=60',
    'https://player.captivate.fm/episode/da911323-a816-4e01-96cc-047abe51c62f?t=60',
  ],
  [
    'https://player.captivate.fm/show/01234567-89ab-4cde-8f01-23456789abcd?t=60',
    'https://player.captivate.fm/show/01234567-89ab-4cde-8f01-23456789abcd?t=60',
  ],
  [
    'https://player.captivate.fm/3635b3e3-7cc3-47f0-9ab9-0797ba456105',
    'https://player.captivate.fm/episode/3635b3e3-7cc3-47f0-9ab9-0797ba456105',
  ],
  [
    'https://player.captivate.fm/collection/569fd388-919d-46a2-8288-6de8af265996?utm_source=newsletter',
    'https://player.captivate.fm/collection/569fd388-919d-46a2-8288-6de8af265996',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://player.captivate.fm/episode/da911323-a816-4e01-96cc-047abe51c62f/#?secret=nkygyFAPpV',
    'https://player.captivate.fm/episode/da911323-a816-4e01-96cc-047abe51c62f',
  ],
  [
    'https://player.captivate.fm/show/f9624de6-8b39-46cc-a055-1728d67a2734/latest/',
    'https://player.captivate.fm/show/f9624de6-8b39-46cc-a055-1728d67a2734/latest',
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://player.captivate.fm/episode/some-episode',
  'https://player.captivate.fm/media/01234567-89ab-4cde-8f01-23456789abcd/episode.mp3',
  'https://myshow.captivate.fm/episode/01234567-89ab-4cde-8f01-23456789abcd',
]

describe('captivate', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(captivate, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(captivate.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(captivate, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(captivate, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(captivate, [value, expected], true)
    })
  })

  it('should build the embed of an episode', () => {
    const value = { id: '01234567-89ab-4cde-8f01-23456789abcd' }
    const expected = 'https://player.captivate.fm/episode/01234567-89ab-4cde-8f01-23456789abcd'

    expect(captivate.buildUrl('episode', value)).toBe(expected)
  })

  it('should return undefined for an id that is no uuid', () => {
    const value = { id: 'some-episode' }

    expect(captivate.buildUrl('show', value)).toBeUndefined()
  })
})
