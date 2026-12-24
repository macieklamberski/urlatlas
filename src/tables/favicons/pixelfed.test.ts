import { describe, expect, it } from 'bun:test'
import type { FaviconEntry } from '../../types.js'
import { pixelfed } from './pixelfed.js'

describe('pixelfed', () => {
  it('should build the lookup URL of an account on its instance', () => {
    const value = { username: 'dansup' }
    const expected: FaviconEntry = {
      uri: 'https://pixelfed.social/api/v1/accounts/lookup?acct=dansup',
      key: 'api',
      pointers: ['/avatar'],
    }
    const site = pixelfed.forSite('https://pixelfed.social/dansup')

    expect(site?.getFaviconEntry('api', { values: value })).toEqual(expected)
  })

  it('should read the default avatar on any instance as a placeholder', () => {
    const value = 'https://pixelfed.social/storage/avatars/default.jpg'
    const expected = 'placeholder'
    const key = pixelfed.readUrl(value, { isAnyHost: true })?.key

    expect(key).toBe(expected)
  })

  it('should read the default PNG avatar with a version query as a placeholder', () => {
    const value = 'https://pixelfed.social/storage/avatars/default.png?v=0'
    const expected = 'placeholder'
    const key = pixelfed.readUrl(value, { isAnyHost: true })?.key

    expect(key).toBe(expected)
  })

  it('should not read an uploaded avatar', () => {
    const value =
      'https://pixelfed.social/storage/avatars/000/000/000/000/000/000/2/mLZr2R47XEwbmasH2M3P_avatar.jpg?v=57'

    expect(pixelfed.readUrl(value, { isAnyHost: true })).toBeUndefined()
  })
})
