import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { podomatic } from './podomatic.js'

const pageCases: Array<PageCase> = [
  [
    'https://example-show.podomatic.com/',
    'podcast',
    { show: 'example-show', domain: 'podomatic.com', scheme: 'https' },
  ],
  [
    'http://example-show.podomatic.com/',
    'podcast',
    { show: 'example-show', domain: 'podomatic.com', scheme: 'http' },
  ],
  [
    'https://www.podomatic.com/podcasts/example-show',
    'podcast',
    { show: 'example-show', scheme: 'https' },
  ],
  [
    'https://www.podomatic.com/podcasts/alice@example.org',
    'podcast',
    { show: 'alice@example.org', scheme: 'https' },
  ],
  [
    'https://www.podomatic.com/podcasts/Example-Show',
    'podcast',
    { show: 'Example-Show', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://www.podomatic.com/Podcasts/example-show',
    'podcast',
    { show: 'example-show', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.example.podomatic.com/',
  'https://www.podomatic.com/podcasts',
  'https://example.com/podcasts/example-show',
]

describe('podomatic', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(podomatic, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(podomatic.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://www.podomatic.com/Podcasts/example-show'
    const page = podomatic.readUrl(value)

    expect(page?.key).toBe('podcast')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(podomatic, [value, key, params], true)
    })
  })
})
