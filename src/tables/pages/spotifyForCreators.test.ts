import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectSchemeRead } from '../../platforms/cases.js'
import { spotifyForCreators } from './spotifyForCreators.js'

const pageCases: Array<PageCase> = [
  ['https://creators.spotify.com/pod/show/example', 'show', { show: 'example' }],
  ['https://creators.spotify.com/pod/profile/example', 'show', { show: 'example' }],
  ['https://creators.spotify.com/pod/profile/example/', 'show', { show: 'example' }],
  [
    'https://creators.spotify.com/pod/profile/example/episodes/Episode-e2abcde',
    'show',
    { show: 'example' },
  ],
  ['https://podcasters.spotify.com/pod/show/example', 'show', { show: 'example' }],
  ['https://podcasters.spotify.com/pod/profile/example', 'show', { show: 'example' }],
  ['https://anchor.fm/example', 'show', { show: 'example' }],
  ['https://anchor.fm/example/episodes/Episode-e2abcde', 'show', { show: 'example' }],
  ['https://anchor.fm/s/1a2b3c4d/podcast/rss', 'station', { stationId: '1a2b3c4d' }],
  ['https://anchor.fm/1a2b3c4d/podcast/rss', 'station', { stationId: '1a2b3c4d' }],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://anchor.fm/example', 'https://creators.spotify.com/pod/show/example'],
  [
    'https://podcasters.spotify.com/pod/show/example',
    'https://creators.spotify.com/pod/show/example',
  ],
  [
    'https://podcasters.spotify.com/pod/profile/example',
    'https://creators.spotify.com/pod/show/example',
  ],
]

const edgePageCases: Array<PageCase> = [
  ['https://creators.spotify.com/POD/Profile/example', 'show', { show: 'example' }],
]

const refusedPageValues: Array<string> = [
  'https://creators.spotify.com/',
  'https://podcasters.spotify.com/',
  'https://anchor.fm/',
  'https://example.com/pod/show/example',
  'https://creators.spotify.com/pod/profile/',
  'https://creators.spotify.com/pod/dashboard',
  'https://example.com/pod/profile/example',
  'https://example.com/',
]

describe('spotifyForCreators', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(spotifyForCreators, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(spotifyForCreators.readUrl(value)).toBeUndefined()
  })

  it.each(pageMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(spotifyForCreators, [value, expected], false)
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://creators.spotify.com/Pod/show/example'
    const page = spotifyForCreators.readUrl(value)

    expect(page?.key).toBe('show')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(spotifyForCreators, [value, key, params], true)
    })
  })
})
