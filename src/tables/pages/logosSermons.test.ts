import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { logosSermons } from './logosSermons.js'

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://sermons.faithlife.com/api/channels/9620173/feed',
    'https://sermons.logos.com/profile/9620173',
  ],
  [
    'https://sermons.logos.com/profile/fbcmin?sso=false',
    'https://sermons.logos.com/profile/fbcmin',
  ],
]

const pageCases: Array<PageCase> = [
  [
    'https://sermons.logos.com/profile/9620173',
    'channel',
    { channelId: '9620173', scheme: 'https' },
  ],
  [
    'https://sermons.faithlife.com/profile/9620173',
    'channel',
    { channelId: '9620173', scheme: 'https' },
  ],
  [
    'https://sermons.logos.com/api/channels/9620173/feed',
    'channel',
    { channelId: '9620173', scheme: 'https' },
  ],
  [
    'https://sermons.faithlife.com/api/channels/9620173/feed',
    'channel',
    { channelId: '9620173', scheme: 'https' },
  ],
  [
    'https://sermons.logos.com/profile/fbcmin',
    'named-channel',
    { name: 'fbcmin', scheme: 'https' },
  ],
  [
    'https://sermons.faithlife.com/profile/fbcmin',
    'named-channel',
    { name: 'fbcmin', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://sermons.logos.com/profile/9620173/',
    'channel',
    { channelId: '9620173', scheme: 'https' },
  ],
]

describe('logos-sermons', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(logosSermons, [value, key, params], false)
  })

  it('should return undefined for a series', () => {
    const value = 'https://sermons.logos.com/series/298278-1-2-samuel'

    expect(logosSermons.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(logosSermons, [value, key, params], true)
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(logosSermons.getMainUrl(value)).toBe(expected)
  })
})
