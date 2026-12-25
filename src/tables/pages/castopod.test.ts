import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { castopod } from './castopod.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.org/@podcast',
    'podcast',
    { handle: 'podcast', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/@podcast/episodes/first-episode',
    'podcast',
    { handle: 'podcast', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/podcasts/@podcast/feed.xml',
    'podcast',
    { handle: 'podcast', scheme: 'https', host: 'example.org', base: ['podcasts'] },
  ],
  ['https://example.org/themes/colors', 'colors', { scheme: 'https', host: 'example.org' }],
  [
    'https://example.org/podcasts/themes/colors',
    'colors',
    { scheme: 'https', host: 'example.org', base: ['podcasts'] },
  ],
  [
    'https://example.org/%40podcast',
    'podcast',
    { handle: 'podcast', scheme: 'https', host: 'example.org' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://example.org/@alice@example.com',
  'https://example.org/',
  'example://example.org/@podcast',
]

describe('castopod', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(castopod, [value, key, params], false, { isAnyHost: true })
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    const options = { isAnyHost: true }

    expect(castopod.readUrl(value, options)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.org/Themes/colors'
    const options = { isAnyHost: true }
    const page = castopod.readUrl(value, options)

    expect(page?.key).toBe('colors')
    expect(page?.isLenientMatch).toBe(true)
  })
})
