import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { bitchute } from './bitchute.js'

const playerCases: Array<PlayerCase> = [
  ['https://www.bitchute.com/embed/0fRr8eQ5hvv8/', 'video', { videoId: '0fRr8eQ5hvv8' }],
  [
    'https://bitchute.com/embed/0fRr8eQ5hvv8/',
    'video',
    { host: 'bitchute.com', videoId: '0fRr8eQ5hvv8', scheme: 'https' },
  ],
  [
    'https://www.bitchute.com/video/0fRr8eQ5hvv8/',
    'video',
    { host: 'www.bitchute.com', videoId: '0fRr8eQ5hvv8', scheme: 'https' },
  ],
  [
    'https://old.bitchute.com/video/0fRr8eQ5hvv8/',
    'video',
    { host: 'old.bitchute.com', videoId: '0fRr8eQ5hvv8', scheme: 'https' },
  ],
  [
    'https://old.bitchute.com/embed/0fRr8eQ5hvv8/',
    'video',
    { host: 'old.bitchute.com', videoId: '0fRr8eQ5hvv8', scheme: 'https' },
  ],
  [
    'https://www.bitchute.com/video/0fRr8eQ5hvv8Nk3TzQpW7bXm4/',
    'video',
    { host: 'www.bitchute.com', videoId: '0fRr8eQ5hvv8Nk3TzQpW7bXm4', scheme: 'https' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://www.bitchute.com/embed/0fRr8eQ5hvv8', 'video', { videoId: '0fRr8eQ5hvv8' }],
  [
    'https://www.bitchute.com/video/0fRr8eQ5hvv8',
    'video',
    { host: 'www.bitchute.com', videoId: '0fRr8eQ5hvv8', scheme: 'https' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://www.bitchute.com/channel/QWCuPAXa5iL2/',
  'https://www.bitchute.com/profile/abcdefghijkl/',
  'https://www.bitchute.com/embed/',
  'https://example.com/embed/0fRr8eQ5hvv8/',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.bitchute.com/embed/0fRr8eQ5hvv8/?feature=oembed',
    'https://www.bitchute.com/embed/0fRr8eQ5hvv8/',
  ],
  ['https://bitchute.com/embed/0fRr8eQ5hvv8/', 'https://www.bitchute.com/embed/0fRr8eQ5hvv8/'],
  ['https://old.bitchute.com/video/0fRr8eQ5hvv8/', 'https://www.bitchute.com/embed/0fRr8eQ5hvv8/'],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://www.bitchute.com/video/0fRr8eQ5hvv8', 'https://www.bitchute.com/embed/0fRr8eQ5hvv8/'],
]

describe('bitchute', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(bitchute, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(bitchute.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(bitchute, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(bitchute, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(bitchute, [value, expected], true)
    })
  })
})
