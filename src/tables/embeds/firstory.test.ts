import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { firstory } from './firstory.js'

const embedCases: Array<EmbedCase> = [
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

const edgeEmbedCases: Array<EmbedCase> = [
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

const refusedEmbedValues: Array<string> = [
  'https://open.firstory.fm/embed/story/',
  'https://open.firstory.fm/embed/story/cmm2q46gw0o4d01y9g95lctm9/extra',
  'https://open.firstory.fm/x/embed/story/cmm2q46gw0o4d01y9g95lctm9',
  'https://open.firstory.fm/embed/clip/cmm2q46gw0o4d01y9g95lctm9',
  'https://open.firstory.fm/embed/user/clr09edvi002601tzc2jy3cfi',
  'https://open.firstory.fm/story/cmm2q46gw0o4d01y9g95lctm9/extra',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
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

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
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

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://open.firstory.fm/embed/story/cmm2q46gw0o4d01y9g95lctm9',
    'https://open.firstory.fm/story/cmm2q46gw0o4d01y9g95lctm9',
  ],
]

describe('firstory', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(firstory, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(firstory.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(firstory, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(firstory.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(firstory, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(firstory, [value, expected], true)
    })
  })
})
