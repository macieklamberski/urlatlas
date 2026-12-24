import { describe, expect, it } from 'bun:test'
import type { FaviconEntry } from '../../types.js'
import { mastodon } from './mastodon.js'

describe('mastodon', () => {
  it('should build the lookup URL of an account on its instance', () => {
    const value = { username: 'Gargron' }
    const expected: FaviconEntry = {
      uri: 'https://mastodon.social/api/v1/accounts/lookup?acct=Gargron',
      key: 'api',
      pointers: ['/avatar'],
    }
    const site = mastodon.forSite('https://mastodon.social/@Gargron')

    expect(site?.getFaviconEntry('api', { values: value })).toEqual(expected)
  })
})
