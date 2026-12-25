import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { audioboom } from './audioboom.js'

const pageCases: Array<PageCase> = [
  [
    'https://audioboom.com/channels/5016155',
    'channel',
    { scheme: 'https', host: 'audioboom.com', channelId: '5016155' },
  ],
  [
    'https://audioboom.com/channels/5016155-daily-news',
    'channel',
    { scheme: 'https', host: 'audioboom.com', channelId: '5016155', slug: 'daily-news' },
  ],
  [
    'https://www.audioboom.com/playlists/12345',
    'playlist',
    { scheme: 'https', host: 'www.audioboom.com', playlistId: '12345' },
  ],
  [
    'https://audioboom.com/playlists/12345-best-of',
    'playlist',
    { scheme: 'https', host: 'audioboom.com', playlistId: '12345', slug: 'best-of' },
  ],
  [
    'https://audioboom.com/channels/5016155.rss',
    'channel',
    { channelId: '5016155', scheme: 'https', host: 'audioboom.com' },
  ],
  [
    'https://audioboom.com/playlists/12345.rss',
    'playlist',
    { playlistId: '12345', scheme: 'https', host: 'audioboom.com' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://audioboom.com/Channels/5016155/episodes',
    'channel',
    { scheme: 'https', host: 'audioboom.com', channelId: '5016155' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://audioboom.com/channels/daily-news',
  'https://audioboom.com/playlists/best-of',
  'https://audioboom.com/channels',
  'https://audioboom.com/posts/5016155',
  'https://example.com/channels/5016155',
]

describe('audioboom', () => {
  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://audioboom.com/Channels/5071123'
    const expected = 'channel'
    const page = audioboom.readUrl(value)

    expect(page?.key).toBe(expected)
    expect(page?.isLenientMatch).toBe(true)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(audioboom, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(audioboom.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(audioboom, [value, key, params], true)
    })
  })
})
