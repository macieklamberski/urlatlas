import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { soundon } from './soundon.js'

const pageCases: Array<PageCase> = [
  [
    'https://player.soundon.fm/p/2b3a8f6c-1234-4abc-9def-0123456789ab',
    'podcast',
    { podcastId: '2b3a8f6c-1234-4abc-9def-0123456789ab' },
  ],
  [
    'https://player.soundon.fm/p/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f',
    'podcast',
    { podcastId: '0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f' },
  ],
  [
    'https://player.soundon.fm/p/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f/episodes/1a2b3c4d-5e6f-4a7b-8c9d-0e1f2a3b4c5d',
    'podcast',
    {
      podcastId: '0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f',
    },
  ],
  [
    'https://player.soundon.fm/embed?podcast=0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f',
    'podcast',
    { podcastId: '0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f' },
  ],
  [
    'https://player.soundon.fm/p/0F4D2C1E-8A3B-4C5D-9E6F-7A8B9C0D1E2F',
    'podcast',
    { podcastId: '0F4D2C1E-8A3B-4C5D-9E6F-7A8B9C0D1E2F' },
  ],
  [
    'https://feeds.soundon.fm/podcasts/2b3a8f6c-1234-4abc-9def-0123456789ab.xml',
    'podcast',
    { podcastId: '2b3a8f6c-1234-4abc-9def-0123456789ab' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://player.soundon.fm/embed/?podcast=2b3a8f6c-1234-4abc-9def-0123456789ab',
    'podcast',
    { podcastId: '2b3a8f6c-1234-4abc-9def-0123456789ab' },
  ],
  [
    'https://player.soundon.fm/embed/?podcast=0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f&episode=1a2b3c4d-5e6f-4a7b-8c9d-0e1f2a3b4c5d',
    'podcast',
    { podcastId: '0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f' },
  ],
  [
    'https://player.soundon.fm/P/0F4D2C1E-8A3B-4C5D-9E6F-7A8B9C0D1E2F',
    'podcast',
    { podcastId: '0F4D2C1E-8A3B-4C5D-9E6F-7A8B9C0D1E2F' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://player.soundon.fm/p/xyz',
  'https://example.com/p/2b3a8f6c-1234-4abc-9def-0123456789ab',
  'https://player.soundon.fm/embed?episode=1a2b3c4d-5e6f-4a7b-8c9d-0e1f2a3b4c5d',
  'https://player.soundon.fm/p/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2fx',
  'https://player.soundon.fm/episode/1a2b3c4d-5e6f-4a7b-8c9d-0e1f2a3b4c5d',
  'https://player.soundon.fm/',
  'https://www.soundon.fm/p/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f',
  'https://example.com/p/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f',
  'https://example.com/',
]

describe('soundon', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(soundon, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(soundon.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://player.soundon.fm/P/2b3a8f6c-1234-4abc-9def-0123456789ab'
    const page = soundon.readUrl(value)

    expect(page?.key).toBe('podcast')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(soundon, [value, key, params], true)
    })
  })
})
