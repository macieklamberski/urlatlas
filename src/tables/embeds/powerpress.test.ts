import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { powerpress } from './powerpress.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://grrotary.org/?powerpress_embed=61144-podcast&powerpress_player=html5video',
    'episode',
    { host: 'grrotary.org', episode: '61144-podcast' },
  ],
  [
    'https://joy.org.au/bentnotes/?powerpress_embed=3443-podcast&powerpress_player=mediaelement-audio',
    'episode',
    { host: 'joy.org.au', base: ['bentnotes'], episode: '3443-podcast' },
  ],
  [
    'https://nynjbengali.com/?powerpress_embed=1784-podcast',
    'episode',
    { host: 'nynjbengali.com', episode: '1784-podcast' },
  ],
  [
    'https://joy.org.au/bentnotes/?powerpress_embed=3443',
    'episode',
    { host: 'joy.org.au', base: ['bentnotes'], episode: '3443' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://example.com/?powerpress_pinw=3443-podcast',
  'https://example.com/?powerpress_player=html5video',
  'https://example.com/feed/podcast/',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://grrotary.org/?powerpress_embed=61144-podcast&powerpress_player=html5video',
    'https://grrotary.org/?powerpress_embed=61144-podcast',
  ],
  [
    'https://joy.org.au/bentnotes/?powerpress_embed=3443-podcast&powerpress_player=mediaelement-audio&utm_source=feed',
    'https://joy.org.au/bentnotes/?powerpress_embed=3443-podcast',
  ],
  [
    'http://nynjbengali.com/?powerpress_embed=1784-podcast',
    'https://nynjbengali.com/?powerpress_embed=1784-podcast',
  ],
]

describe('powerpress', () => {
  const options = { isAnyHost: true }

  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(powerpress, [value, key, params], false, options)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(powerpress.readUrl(value, options)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expect(powerpress.getMainUrl(value, options)).toBe(expected)
  })

  it('should not read a frame off any host', () => {
    const value = 'https://grrotary.org/?powerpress_embed=61144-podcast'

    expect(powerpress.readUrl(value)).toBeUndefined()
  })
})
