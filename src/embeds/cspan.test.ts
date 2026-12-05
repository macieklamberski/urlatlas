import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { cspan } from './cspan.js'

const playerCases: Array<PlayerCase> = [
  ['https://www.c-span.org/video/standalone/?c5108942', 'video', { id: 'c5108942' }],
  ['https://www.c-span.org/video/standalone/?173607-1', 'video', { id: '173607-1' }],
  [
    'https://www.c-span.org/video/standalone/?c5108942/tim-tebow-appeals-lawmakers',
    'video',
    { id: 'c5108942', slug: 'tim-tebow-appeals-lawmakers' },
  ],
  [
    'https://www.c-span.org/video/standalone/?457171-1&start=9398',
    'video',
    { id: '457171-1', start: '9398' },
  ],
  ['https://www.c-span.org/video/?c4509010', 'video', { id: 'c4509010' }],
  [
    'https://www.c-span.org/video/?173607-1/immigration-policy-issues',
    'video',
    { id: '173607-1', slug: 'immigration-policy-issues' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://c-span.org/video/standalone/?c5108942', 'video', { id: 'c5108942' }],
  ['https://www.c-span.org/VIDEO/STANDALONE/?c5108942', 'video', { id: 'c5108942' }],
]

const refusedPlayerValues: Array<string> = [
  'https://www.c-span.org/video/standalone/',
  'https://www.c-span.org/video/standalone/?start=10',
  'https://www.c-span.org/x/video/standalone/?c4509010',
  'https://www.c-span.org/video/standalone/extra/?c4509010',
  'https://www.c-span.org/x/standalone/?c4509010',
  'https://evil.test/video/standalone/?c4509010',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.c-span.org/video/standalone/?c5108942/tim-tebow-appeals-lawmakers',
    'https://www.c-span.org/video/standalone/?c5108942',
  ],
  [
    'https://www.c-span.org/video/standalone/?457171-1/us-senate-blocks-competing-bills&start=9398',
    'https://www.c-span.org/video/standalone/?457171-1&start=9398',
  ],
  [
    'https://www.c-span.org/video/standalone/?c4509010&utm_source=feed&start=120',
    'https://www.c-span.org/video/standalone/?c4509010&start=120',
  ],
  [
    'https://www.c-span.org/video/standalone/?c4509010&start=2:36',
    'https://www.c-span.org/video/standalone/?c4509010&start=2:36',
  ],
  [
    'https://www.c-span.org/video/?173607-1/immigration-policy-issues',
    'https://www.c-span.org/video/standalone/?173607-1',
  ],
  [
    'http://www.c-span.org/video/standalone/?C4509010_x',
    'https://www.c-span.org/video/standalone/?C4509010_x',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.c-span.org/VIDEO/STANDALONE/?c5108942',
    'https://www.c-span.org/video/standalone/?c5108942',
  ],
]

describe('cspan', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(cspan, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(cspan.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(cspan, [value, expected], false)
  })

  it('should build the player of a clip', () => {
    const value = { id: 'c5108942' }
    const expected = 'https://www.c-span.org/video/standalone/?c5108942'

    expect(cspan.buildUrl('video', value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(cspan, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(cspan, [value, expected], true)
    })
  })
})
