import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { sermonNet } from './sermonNet.js'

const pageCases: Array<PageCase> = [
  [
    'https://gracehillchurch.sermon.net/',
    'church',
    { host: 'gracehillchurch.sermon.net', scheme: 'https' },
  ],
  [
    'https://gracehillchurch.sermon.net/main/main/21538657',
    'channel',
    {
      host: 'gracehillchurch.sermon.net',
      mediaCentre: 'main',
      channel: 'main',
      scheme: 'https',
    },
  ],
  [
    'https://oakchapel.sermon.net/main/bob',
    'channel',
    { host: 'oakchapel.sermon.net', mediaCentre: 'main', channel: 'bob', scheme: 'https' },
  ],
  [
    'https://alicechurch.sermon.net/Sermon_Player',
    'church',
    { host: 'alicechurch.sermon.net', scheme: 'https' },
  ],
  [
    'https://gracehillchurch.sermon.net/main/gracehill',
    'channel',
    {
      host: 'gracehillchurch.sermon.net',
      mediaCentre: 'main',
      channel: 'gracehill',
      scheme: 'https',
    },
  ],
  [
    'https://gracehillchurch.sermon.net/main/shared',
    'channel',
    { host: 'gracehillchurch.sermon.net', mediaCentre: 'main', channel: 'shared', scheme: 'https' },
  ],
  ['https://bobchurch.sermon.net/', 'church', { host: 'bobchurch.sermon.net', scheme: 'https' }],
  [
    'https://riverchurch.sermon.net/',
    'church',
    { host: 'riverchurch.sermon.net', scheme: 'https' },
  ],
  [
    'http://example.sermon.net/main/sermons',
    'channel',
    { host: 'example.sermon.net', mediaCentre: 'main', channel: 'sermons', scheme: 'http' },
  ],
  [
    'https://example.sermon.net/main/bob',
    'channel',
    { host: 'example.sermon.net', mediaCentre: 'main', channel: 'bob', scheme: 'https' },
  ],
  ['http://example.sermon.net/', 'church', { host: 'example.sermon.net', scheme: 'http' }],
]

const refusedPageValues: Array<string> = [
  'https://www.example.sermon.net/',
  'https://www.sermon.net/',
  'https://sermon.net/',
  'https://example.com/',
]

const feedPageCases: Array<PageCase> = [
  ['https://example.sermon.net/rss', 'church', { host: 'example.sermon.net', scheme: 'https' }],
  [
    'https://example.sermon.net/rss/main',
    'church',
    {
      host: 'example.sermon.net',
      channel: 'main',
      scheme: 'https',
    },
  ],
  [
    'https://example.sermon.net/rss/main/audio',
    'church',
    {
      host: 'example.sermon.net',
      channel: 'main',
      scheme: 'https',
    },
  ],
  [
    'https://example.sermon.net/rss/main/audio_pdf',
    'church',
    {
      host: 'example.sermon.net',
      channel: 'main',
      scheme: 'https',
    },
  ],
  [
    'https://example.sermon.net/rss/main/video',
    'church',
    {
      host: 'example.sermon.net',
      channel: 'main',
      scheme: 'https',
    },
  ],
]

const lenientFeedPageCases: Array<PageCase> = [
  [
    'https://example.sermon.net/rss/',
    'church',
    {
      host: 'example.sermon.net',
      scheme: 'https',
    },
  ],
  [
    'https://example.sermon.net/rss/main/',
    'church',
    {
      host: 'example.sermon.net',
      channel: 'main',
      scheme: 'https',
    },
  ],
  [
    'https://example.sermon.net/rss/main/audio/',
    'church',
    {
      host: 'example.sermon.net',
      channel: 'main',
      scheme: 'https',
    },
  ],
  [
    'https://example.sermon.net/rss/main/audio_pdf/',
    'church',
    {
      host: 'example.sermon.net',
      channel: 'main',
      scheme: 'https',
    },
  ],
  [
    'https://example.sermon.net/rss/main/video/',
    'church',
    {
      host: 'example.sermon.net',
      channel: 'main',
      scheme: 'https',
    },
  ],
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://example.sermon.net/rss', 'https://example.sermon.net/'],
  ['https://example.sermon.net/rss/main', 'https://example.sermon.net/'],
  ['https://example.sermon.net/rss/main/audio', 'https://example.sermon.net/'],
  ['https://example.sermon.net/rss/main/audio_pdf', 'https://example.sermon.net/'],
  ['https://example.sermon.net/rss/main/video', 'https://example.sermon.net/'],
]

describe('sermonNet', () => {
  it.each(feedPageCases)('should read the feed %s as the %s page', (value, key, params) => {
    expectRead(sermonNet, [value, key, params], false)
  })

  it.each(lenientFeedPageCases)('should read the feed %s as the %s page', (value, key, params) => {
    expectRead(sermonNet, [value, key, params], true)
  })

  it('should write the slash spelling of a channel feed as the church page', () => {
    const value = 'https://example.sermon.net/rss/main/'
    const expected = 'https://example.sermon.net/'

    expect(sermonNet.getMainUrl(value)).toBe(expected)
  })

  it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
    expectMainUrl(sermonNet, [value, expected], false)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(sermonNet, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(sermonNet.readUrl(value)).toBeUndefined()
  })
})
