import { describe, expect, it } from 'bun:test'
import { mastodon } from './mastodon.js'

describe('mastodon', () => {
  it('should build the lookup URL of an account on its instance', () => {
    const value = { username: 'Gargron' }
    const expected = 'https://mastodon.social/api/v1/accounts/lookup?acct=Gargron'
    const site = mastodon.forSite('https://mastodon.social/@Gargron')

    expect(site?.buildUrl('profile', value)).toBe(expected)
  })
})
