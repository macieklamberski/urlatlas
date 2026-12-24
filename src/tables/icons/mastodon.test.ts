import { describe, expect, it } from 'bun:test'
import { mastodon } from './mastodon.js'

describe('mastodon', () => {
  it('should build the lookup URL of an account on its instance', () => {
    const value = { username: 'Gargron' }
    const expected = 'https://mastodon.social/api/v1/accounts/lookup?acct=Gargron'
    const site = mastodon.forSite('https://mastodon.social/@Gargron')

    expect(site?.buildUrl('profile', value)).toBe(expected)
  })

  it('should read the shared image of an account without an avatar as a placeholder', () => {
    const value = 'https://fosstodon.org/avatars/original/missing.png'
    const isPlaceholder = mastodon.readUrl(value, { isAnyHost: true })?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should still build the lookup URL with the placeholder row above it', () => {
    const value = { username: 'Gargron' }
    const expected = 'https://mastodon.social/api/v1/accounts/lookup?acct=Gargron'
    const site = mastodon.forSite('https://mastodon.social/@Gargron')

    expect(site?.buildUrl('profile', value)).toBe(expected)
  })

  it('should build the lookup URL of the account of a media page', () => {
    const value = { username: 'Gargron' }
    const expected = 'https://mastodon.social/api/v1/accounts/lookup?acct=Gargron'
    const site = mastodon.forSite('https://mastodon.social/@Gargron/media')

    expect(site?.buildUrl('media', value)).toBe(expected)
  })

  it('should build the image of the owner of a posts feed', () => {
    const value = { username: 'Gargron' }
    const expected = 'https://mastodon.social/api/v1/accounts/lookup?acct=Gargron'
    const site = mastodon.forSite('https://mastodon.social/@Gargron')

    expect(site?.buildUrl('posts', value)).toBe(expected)
  })
})
