import { describe, expect, it } from 'bun:test'
import { misskey } from './misskey.js'

describe('misskey', () => {
  it('should build the avatar URL of an account on its instance', () => {
    const value = { username: 'syuilo' }
    const expected = 'https://misskey.io/avatar/@syuilo'
    const site = misskey.forSite('https://misskey.io/@syuilo')

    expect(site?.buildUrl('profile', value)).toBe(expected)
  })

  it('should build the avatar URL of a remote account', () => {
    const value = { username: 'Gargron@mastodon.social' }
    const expected = 'https://misskey.io/avatar/@Gargron@mastodon.social'
    const site = misskey.forSite('https://misskey.io/@Gargron@mastodon.social')

    expect(site?.buildUrl('profile', value)).toBe(expected)
  })

  it('should read an identicon as a placeholder', () => {
    const value = 'https://misskey.io/identicon/nity_2011@misskey.io'
    const isPlaceholder = misskey.readUrl(value, { isAnyHost: true })?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should read the default avatar as a placeholder', () => {
    const value = 'https://misskey.io/static-assets/avatar.png'
    const isPlaceholder = misskey.readUrl(value, { isAnyHost: true })?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should read the unknown account image as a placeholder', () => {
    const value = 'https://misskey.io/static-assets/user-unknown.png'
    const isPlaceholder = misskey.readUrl(value, { isAnyHost: true })?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should not read another static asset as a placeholder', () => {
    const value = 'https://misskey.io/static-assets/splash.png'

    expect(misskey.readUrl(value, { isAnyHost: true })).toBeUndefined()
  })

  it('should read an avatar URL of an account as its image', () => {
    const value = 'https://misskey.io/avatar/@syuilo'
    const match = misskey.readUrl(value, { isAnyHost: true })

    expect(match?.key).toBe('profile')
    expect(match?.row.isPlaceholder).toBeUndefined()
  })

  it('should build the image of the owner of a posts feed', () => {
    const value = { username: 'syuilo' }
    const expected = 'https://misskey.io/avatar/@syuilo'
    const site = misskey.forSite('https://misskey.io/@syuilo')

    expect(site?.buildUrl('posts', value)).toBe(expected)
  })
})
