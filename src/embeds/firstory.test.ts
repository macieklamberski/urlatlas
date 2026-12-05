import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { firstory } from './firstory.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://open.firstory.fm/embed/story/cmm2q46gw0o4d01y9g95lctm9',
    'story',
    { storyId: 'cmm2q46gw0o4d01y9g95lctm9' },
  ],
  [
    'https://open.firstory.fm/embed/story/CMM2Q46GW0O4D01Y9G95LCTM9',
    'story',
    { storyId: 'CMM2Q46GW0O4D01Y9G95LCTM9' },
  ],
  [
    'https://open.firstory.me/embed/story/cmk1xu3df002q01s51t9h9tue',
    'story',
    { storyId: 'cmk1xu3df002q01s51t9h9tue' },
  ],
  [
    'https://open.firstory.fm/story/cmm2q46gw0o4d01y9g95lctm9',
    'story',
    { storyId: 'cmm2q46gw0o4d01y9g95lctm9' },
  ],
  [
    'https://open.firstory.me/story/cmm2q46gw0o4d01y9g95lctm9',
    'story',
    { storyId: 'cmm2q46gw0o4d01y9g95lctm9' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://open.firstory.fm/embed/story/cmm2q46gw0o4d01y9g95lctm9/',
    'story',
    { storyId: 'cmm2q46gw0o4d01y9g95lctm9' },
  ],
  [
    'https://open.firstory.fm/EMBED/STORY/cmm2q46gw0o4d01y9g95lctm9',
    'story',
    { storyId: 'cmm2q46gw0o4d01y9g95lctm9' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://open.firstory.fm/embed/story/',
  'https://open.firstory.fm/embed/story/cmm2q46gw0o4d01y9g95lctm9/extra',
  'https://open.firstory.fm/x/embed/story/cmm2q46gw0o4d01y9g95lctm9',
  'https://open.firstory.fm/embed/clip/cmm2q46gw0o4d01y9g95lctm9',
  'https://open.firstory.fm/embed/user/clr09edvi002601tzc2jy3cfi',
  'https://open.firstory.fm/story/cmm2q46gw0o4d01y9g95lctm9/extra',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://open.firstory.fm/embed/story/cmm2q46gw0o4d01y9g95lctm9?utm_source=newsletter',
    'https://open.firstory.fm/embed/story/cmm2q46gw0o4d01y9g95lctm9',
  ],
  [
    'https://open.firstory.me/embed/story/cmm2q46gw0o4d01y9g95lctm9?description=1',
    'https://open.firstory.fm/embed/story/cmm2q46gw0o4d01y9g95lctm9',
  ],
  [
    'https://open.firstory.me/story/cmm2q46gw0o4d01y9g95lctm9',
    'https://open.firstory.fm/embed/story/cmm2q46gw0o4d01y9g95lctm9',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://open.firstory.fm/story/cmm2q46gw0o4d01y9g95lctm9/',
    'https://open.firstory.fm/embed/story/cmm2q46gw0o4d01y9g95lctm9',
  ],
  [
    'https://open.firstory.fm/embed/story/cmm2q46gw0o4d01y9g95lctm9/',
    'https://open.firstory.fm/embed/story/cmm2q46gw0o4d01y9g95lctm9',
  ],
  [
    'https://open.firstory.fm/EMBED/STORY/cmm2q46gw0o4d01y9g95lctm9',
    'https://open.firstory.fm/embed/story/cmm2q46gw0o4d01y9g95lctm9',
  ],
]

describe('firstory', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(firstory, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(firstory.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(firstory, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(firstory, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(firstory, [value, expected], true)
    })
  })
})
