import { describe, expect, it } from 'bun:test'
import { acast as acastPlatform } from '../platforms/acast.js'
import type { EmbedCase, EmbedMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { acast } from './acast.js'

const embedCases: Array<EmbedCase> = [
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
  [
    'https://embed.acast.com/my-show/some-episode?seek=120',
    'episode',
    { slug: 'my-show', episode: 'some-episode', seek: '120' },
  ],
  ['https://player.pippa.io/natalie-sisson', 'show', { slug: 'natalie-sisson' }],
  [
    'https://player.pippa.io/jackson-fuller/episodes/angela-alioto-talks-flintstone-house?theme=default&cover=1&latest=1',
    'episode',
    { slug: 'jackson-fuller', episode: 'angela-alioto-talks-flintstone-house' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://embed.acast.com/$',
  'https://embed.acast.com/my-show/some-episode/extra',
  'https://shows.acast.com/my-show',
  'https://example.com/my-show',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://embed.acast.com/$/my-show/some-episode',
    'https://embed.acast.com/my-show/some-episode',
  ],
  [
    'https://player.acast.com/my-show/episodes/some-episode',
    'https://embed.acast.com/my-show/some-episode',
  ],
  ['https://player.acast.com/$/my-show', 'https://embed.acast.com/my-show'],
  [
    'https://embed.acast.com/$/my-show/some-episode?seek=120&utm_source=feed',
    'https://embed.acast.com/my-show/some-episode?seek=120',
  ],
  [
    'https://embed.acast.com/my-show?episode-order=asc&feed=true&theme=light',
    'https://embed.acast.com/my-show?feed=true&episode-order=asc',
  ],
  [
    'https://embed.acast.com/my-show?token=abc123&locked=false',
    'https://embed.acast.com/my-show?token=abc123&locked=false',
  ],
  [
    'https://embed.acast.com/my-show/some-episode?playlistId=abc123',
    'https://embed.acast.com/my-show/some-episode?playlistId=abc123',
  ],
  [
    'https://player.acast.com/my-show/episodes/some-episode?theme=default&cover=1&latest=1',
    'https://embed.acast.com/my-show/some-episode',
  ],
  ['https://player.pippa.io/natalie-sisson', 'https://embed.acast.com/natalie-sisson'],
  [
    'https://player.pippa.io/jackson-fuller/episodes/angela-alioto-talks-flintstone-house?theme=default&cover=1&latest=1',
    'https://embed.acast.com/jackson-fuller/angela-alioto-talks-flintstone-house',
  ],
]

describe('acast', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(acast, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(acast.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(acast, [value, expected], false)
  })

  it('should build the embed of an episode', () => {
    const value = {
      slug: 'my-show',
      episode: 'some-episode',
    }
    const expected = 'https://embed.acast.com/my-show/some-episode'

    expect(acast.buildUrl('episode', value)).toBe(expected)
  })

  it('should build the embed of a show', () => {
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

  it('should build the embed from the values of a page', () => {
    const value = acastPlatform.pages.readUrl('https://shows.acast.com/my-show')?.values
    const expected = 'https://embed.acast.com/my-show'

    expect(acast.buildUrl('show', value)).toBe(expected)
  })
})
