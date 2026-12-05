import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { standFm } from './standFm.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://stand.fm/embed/episodes/6a8065825e9572e804f8a5cb',
    'episode',
    { episodeId: '6a8065825e9572e804f8a5cb' },
  ],
  [
    'https://stand.fm/episodes/6a8065825e9572e804f8a5cb',
    'episode',
    { episodeId: '6a8065825e9572e804f8a5cb' },
  ],
  [
    'https://stand.fm/embed/channels/645af1b90b5e6b2d87ce1dc9',
    'channel',
    { channelId: '645af1b90b5e6b2d87ce1dc9' },
  ],
  [
    'https://stand.fm/channels/645af1b90b5e6b2d87ce1dc9',
    'channel',
    { channelId: '645af1b90b5e6b2d87ce1dc9' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://stand.fm/Episodes/6a8065825e9572e804f8a5cb',
    'episode',
    { episodeId: '6a8065825e9572e804f8a5cb' },
  ],
  [
    'https://stand.fm/EMBED/CHANNELS/645af1b90b5e6b2d87ce1dc9',
    'channel',
    { channelId: '645af1b90b5e6b2d87ce1dc9' },
  ],
  [
    'https://stand.fm/embed/episodes/6a8065825e9572e804f8a5cb/',
    'episode',
    { episodeId: '6a8065825e9572e804f8a5cb' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://stand.fm/episodes/new',
  'https://stand.fm/episodes/not-an-object-id',
  'https://stand.fm/2024/6a8065825e9572e804f8a5cb',
  'https://stand.fm/lives/645af1b90b5e6b2d87ce1dc9',
  'https://stand.fm/',
  'https://evil.test/episodes/6a8065825e9572e804f8a5cb',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://stand.fm/episodes/6a8065825e9572e804f8a5cb',
    'https://stand.fm/embed/episodes/6a8065825e9572e804f8a5cb',
  ],
  [
    'http://stand.fm/channels/645af1b90b5e6b2d87ce1dc9?utm_source=feed',
    'https://stand.fm/embed/channels/645af1b90b5e6b2d87ce1dc9',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://stand.fm/Episodes/6a8065825e9572e804f8a5cb/',
    'https://stand.fm/embed/episodes/6a8065825e9572e804f8a5cb',
  ],
]

describe('standFm', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(standFm, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(standFm.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(standFm, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(standFm, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(standFm, [value, expected], true)
    })
  })
})
