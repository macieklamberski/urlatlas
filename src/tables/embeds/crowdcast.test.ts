import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { crowdcast } from './crowdcast.js'

const embedCases: Array<EmbedCase> = [
  ['https://www.crowdcast.io/c/langsmith', 'event', { eventCode: 'langsmith' }],
  [
    'https://crowdcast.io/c/46erbpbz609r',
    'event',
    { host: 'crowdcast.io', scheme: 'https', eventCode: '46erbpbz609r' },
  ],
  [
    'https://www.crowdcast.io/c/langsmith/register',
    'event',
    { host: 'www.crowdcast.io', scheme: 'https', eventCode: 'langsmith' },
  ],
  [
    'https://www.crowdcast.io/c/langsmith/clips/7abca121-e19c-4415-8154-23036af40f57',
    'event',
    { host: 'www.crowdcast.io', scheme: 'https', eventCode: 'langsmith' },
  ],
  [
    'https://www.crowdcast.io/c/langsmith/q/question',
    'event',
    { host: 'www.crowdcast.io', scheme: 'https', eventCode: 'langsmith' },
  ],
  [
    'https://www.crowdcast.io/c/virtualpayaraconference/xstAZ',
    'event',
    { host: 'www.crowdcast.io', scheme: 'https', eventCode: 'virtualpayaraconference' },
  ],
  [
    'https://www.crowdcast.io/c/virtualpayaraconference/xstAZ/extra',
    'event',
    {
      host: 'www.crowdcast.io',
      scheme: 'https',
      eventCode: 'virtualpayaraconference',
    },
  ],
  [
    'https://crowdcast.io/c/neuromatch_1',
    'event',
    { host: 'crowdcast.io', scheme: 'https', slug: 'neuromatch' },
  ],
  [
    'https://www.crowdcast.io/c/the-evening-jones-08-07-23_1',
    'event',
    { slug: 'the-evening-jones-08-07-23' },
  ],
  [
    'https://www.crowdcast.io/c/the-evening-jones-08-07-23_1/register',
    'event',
    { host: 'www.crowdcast.io', scheme: 'https', slug: 'the-evening-jones-08-07-23' },
  ],
  [
    'https://www.crowdcast.io/c/the-evening-jones-08-07-23_1/clips/7abca121-e19c-4415-8154-23036af40f57',
    'event',
    { host: 'www.crowdcast.io', scheme: 'https', slug: 'the-evening-jones-08-07-23' },
  ],
  [
    'https://www.crowdcast.io/c/the-evening-jones-08-07-23_1/q/question',
    'event',
    { host: 'www.crowdcast.io', scheme: 'https', slug: 'the-evening-jones-08-07-23' },
  ],
  [
    'https://www.crowdcast.io/c/neuromatch_1/9',
    'event',
    { host: 'www.crowdcast.io', scheme: 'https', slug: 'neuromatch' },
  ],
  [
    'https://www.crowdcast.io/c/neuromatch_1/9/extra',
    'event',
    { host: 'www.crowdcast.io', scheme: 'https', slug: 'neuromatch' },
  ],
  [
    'https://www.crowdcast.io/e/the-evening-jones-08-07-23?navlinks=false&embed=true',
    'event',
    { host: 'www.crowdcast.io', scheme: 'https', slug: 'the-evening-jones-08-07-23' },
  ],
  [
    'https://www.crowdcast.io/e/victortorres/register',
    'event',
    { host: 'www.crowdcast.io', scheme: 'https', slug: 'victortorres' },
  ],
  [
    'https://www.crowdcast.io/e/the-evening-jones-08-07-23/clips/7abca121-e19c-4415-8154-23036af40f57?embed=true',
    'event',
    { host: 'www.crowdcast.io', scheme: 'https', slug: 'the-evening-jones-08-07-23' },
  ],
  [
    'https://www.crowdcast.io/e/the-evening-jones-08-07-23/q/question',
    'event',
    { host: 'www.crowdcast.io', scheme: 'https', slug: 'the-evening-jones-08-07-23' },
  ],
  [
    'https://www.crowdcast.io/e/neuromatch/9',
    'event',
    { host: 'www.crowdcast.io', scheme: 'https', slug: 'neuromatch' },
  ],
  [
    'https://www.crowdcast.io/clips/7abca121-e19c-4415-8154-23036af40f57?embed=1',
    'clip',
    { clipId: '7abca121-e19c-4415-8154-23036af40f57' },
  ],
  [
    'https://www.crowdcast.io/clips/7abca121-e19c-4415-8154-23036af40f57',
    'clip',
    { clipId: '7abca121-e19c-4415-8154-23036af40f57' },
  ],
  [
    'https://www.crowdcast.io/clips/7abca121-e19c-4415-8154-23036af40f57/extra',
    'clip',
    { clipId: '7abca121-e19c-4415-8154-23036af40f57' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://www.crowdcast.io/c/langsmith/', 'event', { eventCode: 'langsmith' }],
  ['https://www.crowdcast.io/C/langsmith', 'event', { eventCode: 'langsmith' }],
  ['https://www.crowdcast.io/c/LangSmith', 'event', { eventCode: 'langsmith' }],
  [
    'https://www.crowdcast.io/e/Stella-Lee',
    'event',
    { host: 'www.crowdcast.io', scheme: 'https', slug: 'stella-lee' },
  ],
  [
    'https://www.crowdcast.io/clips/7abca121-e19c-4415-8154-23036af40f57?utm_source=feed&amp;embed=1',
    'clip',
    { clipId: '7abca121-e19c-4415-8154-23036af40f57' },
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.crowdcast.io/c/LangSmith', 'https://www.crowdcast.io/c/langsmith'],
  ['https://www.crowdcast.io/e/Stella-Lee', 'https://www.crowdcast.io/c/stella-lee_1'],
]

const refusedEmbedValues: Array<string> = [
  'https://www.crowdcast.io/',
  'https://www.crowdcast.io/c/',
  'https://www.crowdcast.io/e/',
  'https://www.crowdcast.io/clips/',
  'https://www.crowdcast.io/@langchain',
  'https://www.crowdcast.io/x/c/langsmith',
  'https://evil.test/c/langsmith',
  'https://www.crowdcast.io.evil.test/c/langsmith',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'http://crowdcast.io/c/langsmith?navlinks=false&embed=true',
    'https://www.crowdcast.io/c/langsmith',
  ],
  ['https://www.crowdcast.io/c/langsmith/register', 'https://www.crowdcast.io/c/langsmith'],
  [
    'https://www.crowdcast.io/c/virtualpayaraconference/xstAZ',
    'https://www.crowdcast.io/c/virtualpayaraconference',
  ],
  [
    'https://www.crowdcast.io/e/the-evening-jones-08-07-23?navlinks=false&embed=true',
    'https://www.crowdcast.io/c/the-evening-jones-08-07-23_1',
  ],
  [
    'https://www.crowdcast.io/c/the-evening-jones-08-07-23_1',
    'https://www.crowdcast.io/c/the-evening-jones-08-07-23_1',
  ],
  ['https://crowdcast.io/e/neuromatch/9', 'https://www.crowdcast.io/c/neuromatch_1'],
  [
    'https://www.crowdcast.io/clips/7abca121-e19c-4415-8154-23036af40f57?embed=true',
    'https://www.crowdcast.io/clips/7abca121-e19c-4415-8154-23036af40f57?embed=1',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.crowdcast.io/e/the-evening-jones-08-07-23',
    'https://www.crowdcast.io/c/the-evening-jones-08-07-23_1',
  ],
  ['https://www.crowdcast.io/e/neuromatch/9', 'https://www.crowdcast.io/c/neuromatch_1'],
  ['https://www.crowdcast.io/c/langsmith/register', 'https://www.crowdcast.io/c/langsmith'],
  [
    'https://www.crowdcast.io/c/virtualpayaraconference/xstAZ',
    'https://www.crowdcast.io/c/virtualpayaraconference',
  ],
  [
    'https://www.crowdcast.io/clips/7abca121-e19c-4415-8154-23036af40f57?embed=1',
    'https://www.crowdcast.io/clips/7abca121-e19c-4415-8154-23036af40f57',
  ],
]

describe('crowdcast', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(crowdcast, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(crowdcast.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(crowdcast, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(crowdcast.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(crowdcast, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(crowdcast, [value, expected], true)
    })
  })
})
