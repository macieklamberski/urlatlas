import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { megaphone } from './megaphone.js'

const pageCases: Array<PageCase> = [
  ['https://playlist.megaphone.fm/?p=ADL1234567890', 'playlist', { showId: 'ADL1234567890' }],
  ['https://player.megaphone.fm/ADL1234567890', 'episode', { episodeId: 'ADL1234567890' }],
  ['https://playlist.megaphone.fm/?p=ABC1234567890', 'playlist', { showId: 'ABC1234567890' }],
  ['https://playlist.megaphone.fm/?p=my-show', 'playlist', { showId: 'my-show' }],
  ['https://player.megaphone.fm/ABC9876543210', 'episode', { episodeId: 'ABC9876543210' }],
  ['https://player.megaphone.fm/?e=ABC9876543210', 'episode', { episodeId: 'ABC9876543210' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://player.megaphone.fm/ABC9876543210/', 'episode', { episodeId: 'ABC9876543210' }],
]

const refusedPageValues: Array<string> = [
  'https://playlist.megaphone.fm/',
  'https://player.megaphone.fm/about',
  'https://example.com/?p=ADL1234567890',
  'https://playlist.megaphone.fm/?p=bad%20id',
  'https://player.megaphone.fm/',
  'https://player.megaphone.fm/services',
  'https://player.megaphone.fm/services/oembed',
  'https://feeds.megaphone.fm/ABC1234567890',
  'https://example.com/?p=ABC1234567890',
  'https://example.com/',
]

describe('megaphone', () => {
  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://playlist.megaphone.fm/?P=ABC1234567890'
    const page = megaphone.readUrl(value)

    expect(page?.key).toBe('playlist')
    expect(page?.isLenientMatch).toBe(true)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(megaphone, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(megaphone.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(megaphone, [value, key, params], true)
    })
  })
})
