import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectRead } from '../platforms/cases.js'
import { powerpress } from './powerpress.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://grrotary.org/?powerpress_embed=61144-podcast&powerpress_player=html5video',
    'episode',
    { scheme: 'https', host: 'grrotary.org', episode: '61144-podcast' },
  ],
  [
    'https://joy.org.au/bentnotes/?powerpress_embed=3443-podcast&powerpress_player=mediaelement-audio',
    'episode',
    { scheme: 'https', host: 'joy.org.au', base: ['bentnotes'], episode: '3443-podcast' },
  ],
  [
    'https://nynjbengali.com/?powerpress_embed=1784-podcast',
    'episode',
    { scheme: 'https', host: 'nynjbengali.com', episode: '1784-podcast' },
  ],
  [
    'https://joy.org.au/bentnotes/?powerpress_embed=3443',
    'episode',
    { scheme: 'https', host: 'joy.org.au', base: ['bentnotes'], episode: '3443' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://example.com/?powerpress_pinw=3443-podcast',
  'https://example.com/?powerpress_player=html5video',
  'https://example.com/feed/podcast/',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://grrotary.org/?powerpress_embed=61144-podcast&powerpress_player=html5video',
    'https://grrotary.org/?powerpress_embed=61144-podcast',
  ],
  [
    'https://joy.org.au/bentnotes/?powerpress_embed=3443-podcast&powerpress_player=mediaelement-audio&utm_source=feed',
    'https://joy.org.au/bentnotes/?powerpress_embed=3443-podcast',
  ],
]

describe('powerpress', () => {
  const options = { isAnyHost: true }

  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(powerpress, [value, key, params], false, options)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(powerpress.readUrl(value, options)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expect(powerpress.getMainUrl(value, options)).toBe(expected)
  })

  it('should not read a frame off any host', () => {
    const value = 'https://grrotary.org/?powerpress_embed=61144-podcast'

    expect(powerpress.readUrl(value)).toBeUndefined()
  })
})
