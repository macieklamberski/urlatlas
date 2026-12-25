import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { friendica } from './friendica.js'

const rootPageCases: Array<PageCase> = [
  [
    'https://example.com/profile/alice',
    'profile',
    { username: 'alice', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/u/alice',
    'profile',
    { username: 'alice', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/~alice',
    'profile',
    { username: 'alice', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/profile/admin',
    'profile',
    { username: 'admin', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/profile/admin/photos',
    'profile',
    { username: 'admin', scheme: 'https', host: 'example.com' },
  ],
]

const edgeRootPageCases: Array<PageCase> = [
  [
    'https://example.com/Profile/alice',
    'profile',
    { username: 'alice', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/Profile/admin',
    'profile',
    { username: 'admin', scheme: 'https', host: 'example.com' },
  ],
]

const refusedPageValues: Array<string> = ['https://example.com/about']

describe('friendica', () => {
  it.each(rootPageCases)('should read %s as the %s page under its origin', (value, key, params) => {
    expectRead(friendica, [value, key, params], false, { base: [] })
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    const options = { base: [] }

    expect(friendica.readUrl(value, options)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.com/Profile/alice'
    const options = { isAnyHost: true }
    const page = friendica.readUrl(value, options)

    expect(page?.key).toBe('profile')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgeRootPageCases)(
      'should read %s as the %s page under its origin',
      (value, key, params) => {
        expectRead(friendica, [value, key, params], true, { base: [] })
      },
    )
  })
})
