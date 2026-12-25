import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { bluesky } from './bluesky.js'

const pageCases: Array<PageCase> = [
  [
    'https://bsky.app/profile/user.bsky.social',
    'profile',
    { host: 'bsky.app', handle: 'user.bsky.social', scheme: 'https' },
  ],
  [
    'https://bsky.app/profile/example.com',
    'profile',
    { host: 'bsky.app', handle: 'example.com', scheme: 'https' },
  ],
  [
    'https://bsky.app/profile/did:plc:z72i7hdynmk6r22z27h6tvur',
    'profile',
    { host: 'bsky.app', handle: 'did:plc:z72i7hdynmk6r22z27h6tvur', scheme: 'https' },
  ],
  [
    'https://bsky.app/profile/user.bsky.social/post/123',
    'profile',
    { host: 'bsky.app', handle: 'user.bsky.social', scheme: 'https' },
  ],
  [
    'https://bsky.app/profile/user.bsky.social/followers',
    'profile',
    { host: 'bsky.app', handle: 'user.bsky.social', scheme: 'https' },
  ],
  [
    'https://deer.social/profile/user.bsky.social',
    'profile',
    { host: 'deer.social', handle: 'user.bsky.social', scheme: 'https' },
  ],
  [
    'https://main.bsky.dev/profile/user.bsky.social',
    'profile',
    { host: 'main.bsky.dev', handle: 'user.bsky.social', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://bsky.app/Profile/user.bsky.social',
    'profile',
    { host: 'bsky.app', handle: 'user.bsky.social', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://bsky.app/profile',
  'https://bsky.app/profile/',
  'https://bsky.app/about',
  'https://bsky.app/settings',
  'https://bsky.app/',
  'https://example.com/profile/user',
  'https://example.com/user',
]

describe('bluesky', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(bluesky, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(bluesky.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://bsky.app/Profile/user.bsky.social'
    const page = bluesky.readUrl(value)

    expect(page?.key).toBe('profile')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(bluesky, [value, key, params], true)
    })
  })
})
