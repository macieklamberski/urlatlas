import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { bitchute } from './bitchute.js'

const embedCases: Array<EmbedCase> = [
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

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://www.bitchute.com/embed/0fRr8eQ5hvv8', 'video', { videoId: '0fRr8eQ5hvv8' }],
  [
    'https://www.bitchute.com/video/0fRr8eQ5hvv8',
    'video',
    { host: 'www.bitchute.com', videoId: '0fRr8eQ5hvv8', scheme: 'https' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://www.bitchute.com/channel/QWCuPAXa5iL2/',
  'https://www.bitchute.com/profile/abcdefghijkl/',
  'https://www.bitchute.com/embed/',
  'https://example.com/embed/0fRr8eQ5hvv8/',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.bitchute.com/embed/0fRr8eQ5hvv8/?feature=oembed',
    'https://www.bitchute.com/embed/0fRr8eQ5hvv8/',
  ],
  ['https://bitchute.com/embed/0fRr8eQ5hvv8/', 'https://www.bitchute.com/embed/0fRr8eQ5hvv8/'],
  ['https://old.bitchute.com/video/0fRr8eQ5hvv8/', 'https://www.bitchute.com/embed/0fRr8eQ5hvv8/'],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.bitchute.com/video/0fRr8eQ5hvv8', 'https://www.bitchute.com/embed/0fRr8eQ5hvv8/'],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.bitchute.com/embed/0fRr8eQ5hvv8/', 'https://www.bitchute.com/video/0fRr8eQ5hvv8/'],
]

describe('bitchute', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(bitchute, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(bitchute.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(bitchute, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(bitchute.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(bitchute, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(bitchute, [value, expected], true)
    })
  })
})
