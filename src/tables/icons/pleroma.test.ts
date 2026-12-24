import { describe, expect, it } from 'bun:test'
import { pleroma } from './pleroma.js'

describe('pleroma', () => {
  it('should build the account URL of a nickname on its instance', () => {
    const value = { username: 'lain' }
    const expected = 'https://lain.com/api/v1/accounts/lain'
    const site = pleroma.forSite('https://lain.com/users/lain')

    expect(site?.buildUrl('profile', value)).toBe(expected)
  })

  it('should build the account URL of an account id', () => {
    const value = { username: '9qrWmR0cKniB0YU0TA' }
    const expected = 'https://lain.com/api/v1/accounts/9qrWmR0cKniB0YU0TA'
    const site = pleroma.forSite('https://lain.com/users/9qrWmR0cKniB0YU0TA')

    expect(site?.buildUrl('profile', value)).toBe(expected)
  })

  it('should give the avatar pointer of the account', () => {
    const value = { username: 'lain' }
    const expected = ['/avatar']
    const entry = pleroma.forSite('https://lain.com/users/lain')?.getIconEntry('profile', value)

    expect(entry?.pointers).toEqual(expected)
  })

  it('should give the avatar pointer of the owner of a posts feed', () => {
    const value = { username: 'captainepoch' }
    const expected = ['/avatar']
    const site = pleroma.forSite('https://stereophonic.space/users/captainepoch/feed.atom')
    const entry = site?.getIconEntry('posts', value)

    expect(entry?.pointers).toEqual(expected)
  })

  it('should read the default avatar on any instance as a placeholder', () => {
    const value = 'https://stereophonic.space/images/avi.png'
    const isPlaceholder = pleroma.readUrl(value, { isAnyHost: true })?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should build the image of the owner of a posts feed', () => {
    const value = { username: 'lain' }
    const expected = 'https://stereophonic.space/api/v1/accounts/lain'
    const site = pleroma.forSite('https://stereophonic.space/users/lain')

    expect(site?.buildUrl('posts', value)).toBe(expected)
  })
})
