import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { pollmaker } from './pollmaker.js'

const embedCases: Array<EmbedCase> = [
  ['https://poll-maker.com/frame4654868x583844A9-146', 'poll', { pollId: '4654868x583844A9-146' }],
  ['https://poll-maker.com/poll5628566x03f27FD0-165', 'poll', { pollId: '5628566x03f27FD0-165' }],
  ['https://poll-maker.com/results51229xe38A54C7-3', 'poll', { pollId: '51229xe38A54C7-3' }],
  ['https://poll-maker.com/frame1932527x9B3E41f8-53', 'poll', { pollId: '1932527x9B3E41f8-53' }],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['http://www.poll-maker.com/results51229xe38A54C7-3', 'poll', { pollId: '51229xe38A54C7-3' }],
  ['https://poll-maker.com/Frame4654868x583844A9-146', 'poll', { pollId: '4654868x583844A9-146' }],
  ['https://poll-maker.com/frame4654868x583844A9-146/', 'poll', { pollId: '4654868x583844A9-146' }],
]

const refusedEmbedValues: Array<string> = [
  'https://evil.test/frame4654868x583844A9-146',
  'https://scripts.poll-maker.com/frame4654868x583844A9-146',
  'https://poll-maker.com/survey4654868x583844A9-146',
  'https://poll-maker.com/x/frame4654868x583844A9-146',
  'https://poll-maker.com/frame4654868x583844A9-146/extra',
  'https://poll-maker.com/frame',
  'https://poll-maker.com.evil.test/frame4654868x583844A9-146',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://poll-maker.com/poll5628566x03f27FD0-165',
    'https://poll-maker.com/frame5628566x03f27FD0-165',
  ],
  [
    'https://poll-maker.com/results51229xe38A54C7-3',
    'https://poll-maker.com/frame51229xe38A54C7-3',
  ],
  [
    'https://poll-maker.com/frame4654868x583844A9-146?utm_source=feed',
    'https://poll-maker.com/frame4654868x583844A9-146',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'http://www.poll-maker.com/results51229xe38A54C7-3',
    'https://poll-maker.com/frame51229xe38A54C7-3',
  ],
  [
    'https://poll-maker.com/Frame4654868x583844A9-146',
    'https://poll-maker.com/frame4654868x583844A9-146',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://poll-maker.com/frame4654868x583844A9-146',
    'https://poll-maker.com/poll4654868x583844A9-146',
  ],
]

describe('pollmaker', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(pollmaker, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(pollmaker.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(pollmaker, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(pollmaker.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(pollmaker, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(pollmaker, [value, expected], true)
    })
  })
})
