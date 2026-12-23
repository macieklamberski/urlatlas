import { describe, expect, it } from 'bun:test'
import { pixelfed } from './pixelfed.js'

describe('pixelfed', () => {
  it('should build the lookup URL of an account on its instance', () => {
    const value = { username: 'dansup' }
    const expected = 'https://pixelfed.social/api/v1/accounts/lookup?acct=dansup'
    const site = pixelfed.forSite('https://pixelfed.social/dansup')

    expect(site?.buildUrl('user', value)).toEqual(expected)
  })

  it('should read the default avatar on any instance as a placeholder', () => {
    const value = 'https://pixelfed.social/storage/avatars/default.jpg'
    const isPlaceholder = pixelfed.readUrl(value, { isAnyHost: true })?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should read the default PNG avatar with a version query as a placeholder', () => {
    const value = 'https://pixelfed.social/storage/avatars/default.png?v=0'
    const isPlaceholder = pixelfed.readUrl(value, { isAnyHost: true })?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should not read an uploaded avatar', () => {
    const value =
      'https://pixelfed.social/storage/avatars/000/000/000/000/000/000/2/mLZr2R47XEwbmasH2M3P_avatar.jpg?v=57'

    expect(pixelfed.readUrl(value, { isAnyHost: true })).toBeUndefined()
  })

  it('should build the image of the owner of a posts feed', () => {
    const value = { username: 'dansup' }
    const expected = 'https://pixelfed.social/api/v1/accounts/lookup?acct=dansup'
    const site = pixelfed.forSite('https://pixelfed.social/dansup')

    expect(site?.buildUrl('posts', value)).toBe(expected)
  })
})
