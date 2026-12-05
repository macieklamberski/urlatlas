import { describe, expect, it } from 'bun:test'
import { acast as acastPlatform } from '../platforms/acast.js'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { acast } from './acast.js'

const playerCases: Array<PlayerCase> = [
  ['https://embed.acast.com/my-show', 'show', { slug: 'my-show' }],
  ['https://embed.acast.com/$/my-show', 'show', { slug: 'my-show' }],
  ['https://player.acast.com/my-show', 'show', { slug: 'my-show' }],
  [
    'https://embed.acast.com/my-show/some-episode',
    'episode',
    { slug: 'my-show', episode: 'some-episode' },
  ],
  [
    'https://embed.acast.com/$/my-show/some-episode',
    'episode',
    { slug: 'my-show', episode: 'some-episode' },
  ],
  [
    'https://player.acast.com/my-show/episodes/some-episode',
    'episode',
    { slug: 'my-show', episode: 'some-episode' },
  ],
  [
    'https://player.acast.com/my-show/some-episode',
    'episode',
    { slug: 'my-show', episode: 'some-episode' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://embed.acast.com/$',
  'https://embed.acast.com/my-show/some-episode/extra',
  'https://shows.acast.com/my-show',
  'https://example.com/my-show',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://embed.acast.com/$/my-show/some-episode',
    'https://embed.acast.com/my-show/some-episode',
  ],
  [
    'https://player.acast.com/my-show/episodes/some-episode',
    'https://embed.acast.com/my-show/some-episode',
  ],
  ['https://player.acast.com/$/my-show', 'https://embed.acast.com/my-show'],
]

describe('acast', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(acast, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(acast.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(acast, [value, expected], false)
  })

  it('should build the player of an episode', () => {
    const value = {
      slug: 'my-show',
      episode: 'some-episode',
    }
    const expected = 'https://embed.acast.com/my-show/some-episode'

    expect(acast.buildUrl('episode', value)).toBe(expected)
  })

  it('should build the player of a show', () => {
    const value = { slug: 'my-show' }
    const expected = 'https://embed.acast.com/my-show'

    expect(acast.buildUrl('show', value)).toBe(expected)
  })

  it('should encode a slash in an episode', () => {
    const value = {
      slug: 'my-show',
      episode: 'a/b',
    }
    const expected = 'https://embed.acast.com/my-show/a%2Fb'

    expect(acast.buildUrl('episode', value)).toBe(expected)
  })

  it('should build the player from the values of a page', () => {
    const value = acastPlatform.pages.readUrl('https://shows.acast.com/my-show')?.values
    const expected = 'https://embed.acast.com/my-show'

    expect(acast.buildUrl('show', value)).toBe(expected)
  })
})
