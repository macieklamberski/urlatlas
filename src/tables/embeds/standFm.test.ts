import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { standFm } from './standFm.js'

const embedCases: Array<EmbedCase> = [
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

const edgeEmbedCases: Array<EmbedCase> = [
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

const refusedEmbedValues: Array<string> = [
  'https://stand.fm/episodes/new',
  'https://stand.fm/episodes/not-an-object-id',
  'https://stand.fm/2024/6a8065825e9572e804f8a5cb',
  'https://stand.fm/lives/645af1b90b5e6b2d87ce1dc9',
  'https://stand.fm/',
  'https://evil.test/episodes/6a8065825e9572e804f8a5cb',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://stand.fm/episodes/6a8065825e9572e804f8a5cb',
    'https://stand.fm/embed/episodes/6a8065825e9572e804f8a5cb',
  ],
  [
    'http://stand.fm/channels/645af1b90b5e6b2d87ce1dc9?utm_source=feed',
    'https://stand.fm/embed/channels/645af1b90b5e6b2d87ce1dc9',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://stand.fm/Episodes/6a8065825e9572e804f8a5cb/',
    'https://stand.fm/embed/episodes/6a8065825e9572e804f8a5cb',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://stand.fm/embed/episodes/6a8065825e9572e804f8a5cb',
    'https://stand.fm/episodes/6a8065825e9572e804f8a5cb',
  ],
  [
    'https://stand.fm/embed/channels/645af1b90b5e6b2d87ce1dc9',
    'https://stand.fm/channels/645af1b90b5e6b2d87ce1dc9',
  ],
]

describe('standFm', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(standFm, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(standFm.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(standFm, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(standFm.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(standFm, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(standFm, [value, expected], true)
    })
  })
})
