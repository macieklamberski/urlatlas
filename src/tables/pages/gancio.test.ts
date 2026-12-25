import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { gancio } from './gancio.js'

const anyHostPageCases: Array<PageCase> = [
  ['https://example.org/', 'site', { scheme: 'https', host: 'example.org' }],
  ['https://example.org/event/book-fair', 'site', { scheme: 'https', host: 'example.org' }],
  [
    'https://example.org/tag/book%20fair',
    'tag',
    { tag: 'book fair', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/place/27/Town%20Hall',
    'place',
    { place: '27', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/collection/Music',
    'collection',
    { collection: 'Music', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/events/tag/music',
    'tag',
    { tag: 'music', scheme: 'https', host: 'example.org', base: ['events'] },
  ],
  ['https://example.org/gancio-events.es.js', 'script', { scheme: 'https', host: 'example.org' }],
  [
    'https://example.org/events/gancio-events.es.js',
    'script',
    { scheme: 'https', host: 'example.org', base: ['events'] },
  ],
]

const edgeAnyHostPageCases: Array<PageCase> = [
  ['https://example.org/Custom_CSS', 'stylesheet', { scheme: 'https', host: 'example.org' }],
  ['https://example.org//custom_css', 'stylesheet', { scheme: 'https', host: 'example.org' }],
]

const feedPageCases: Array<PageCase> = [
  [
    'https://example.com/feed/rss/tag/music',
    'tag',
    {
      tag: 'music',
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/feed/rss/place/12',
    'place',
    {
      place: '12',
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/feed/rss/collection/Concerts',
    'collection',
    {
      collection: 'Concerts',
      scheme: 'https',
      host: 'example.com',
    },
  ],
  ['https://example.com/feed/rss', 'site', { scheme: 'https', host: 'example.com' }],
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://example.com/feed/rss/tag/music', 'https://example.com/tag/music'],
  ['https://example.com/feed/rss/place/12', 'https://example.com/place/12'],
  ['https://example.com/feed/rss/collection/Concerts', 'https://example.com/collection/Concerts'],
  ['https://example.com/feed/rss/tag/music/', 'https://example.com/tag/music'],
  ['https://example.com/feed/rss/place/12/', 'https://example.com/place/12'],
  ['https://example.com/feed/rss/collection/Concerts/', 'https://example.com/collection/Concerts'],
]

describe('gancio', () => {
  it.each(feedPageCases)('should read the feed %s as the %s page', (value, key, params) => {
    expectRead(gancio, [value, key, params], false, { isAnyHost: true })
  })

  it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
    expect(gancio.getMainUrl(value, { isAnyHost: true })).toBe(expected)
  })

  it.each(anyHostPageCases)('should read %s as the %s page on any host', (value, key, params) => {
    expectRead(gancio, [value, key, params], false, { isAnyHost: true })
  })

  it('should read the custom stylesheet as the root of its install', () => {
    const value = 'https://example.com/events/custom_css'
    const options = { isAnyHost: true }
    const expected = {
      scheme: 'https',
      host: 'example.com',
      base: ['events'],
    }
    const page = gancio.readUrl(value, options)

    expect(page?.key).toBe('stylesheet')
    expect(page?.values).toEqual(expected)
  })

  it('should read a place page under the root given', () => {
    const value = 'https://example.com/events/place/12/town-hall'
    const options = { base: ['events'] }
    const expected = {
      place: '12',
      scheme: 'https',
      host: 'example.com',
      base: ['events'],
    }

    const page = gancio.readUrl(value, options)

    expect(page?.values).toEqual(expected)
  })

  it('should return undefined for a page outside the root given', () => {
    const value = 'https://example.com/other'
    const options = { base: ['events'] }

    expect(gancio.readUrl(value, options)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.org/Tag/book%20fair'
    const options = { isAnyHost: true }
    const page = gancio.readUrl(value, options)

    expect(page?.key).toBe('tag')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgeAnyHostPageCases)(
      'should read %s as the %s page on any host',
      (value, key, params) => {
        expectRead(gancio, [value, key, params], true, { isAnyHost: true })
      },
    )
  })
})
