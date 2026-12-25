import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { pleroma } from './pleroma.js'

const pageCases: Array<PageCase> = [
  [
    'https://pleroma.example/users/alice',
    'profile',
    { username: 'alice', scheme: 'https', host: 'pleroma.example' },
  ],
  [
    'https://pleroma.example/users/alice/feed.atom',
    'profile',
    { username: 'alice', scheme: 'https', host: 'pleroma.example' },
  ],
  [
    'https://pleroma.example/@alice',
    'profile',
    { username: 'alice', scheme: 'https', host: 'pleroma.example' },
  ],
  [
    'https://pleroma.example/about',
    'profile',
    { username: 'about', scheme: 'https', host: 'pleroma.example' },
  ],
  [
    'https://pleroma.example/api/pleroma/frontend_configurations',
    'api',
    { scheme: 'https', host: 'pleroma.example' },
  ],
  [
    'https://pleroma.example/users/j%C3%B6rg',
    'profile',
    { username: 'jörg', scheme: 'https', host: 'pleroma.example' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://pleroma.example/alice/',
    'profile',
    { scheme: 'https', host: 'pleroma.example', username: 'alice' },
  ],
  [
    'https://pleroma.example/@alice/',
    'profile',
    { scheme: 'https', host: 'pleroma.example', username: 'alice' },
  ],
  [
    'https://pleroma.example/Users/alice',
    'profile',
    { username: 'alice', scheme: 'https', host: 'pleroma.example' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://pleroma.example/',
  'https://pleroma.example/main/all',
  'https://pleroma.example/api/v1/instance',
]

describe('pleroma', () => {
  it.each(pageCases)('should read %s as the %s page under its origin', (value, key, params) => {
    expectRead(pleroma, [value, key, params], false, { base: [] })
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    const options = { base: [] }

    expect(pleroma.readUrl(value, options)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://pleroma.example/Users/alice'
    const options = { isAnyHost: true }
    const page = pleroma.readUrl(value, options)

    expect(page?.key).toBe('profile')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)(
      'should read %s as the %s page under its origin',
      (value, key, params) => {
        expectRead(pleroma, [value, key, params], true, { base: [] })
      },
    )
  })
})
