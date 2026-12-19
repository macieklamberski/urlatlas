import { describe, expect, it } from 'bun:test'
import { hatena } from './hatena.js'

describe('hatena', () => {
  it('should build the icon of a user', () => {
    const value = { username: 'hatenabookmark' }
    const expected =
      'https://cdn.profile-image.st-hatena.com/users/hatenabookmark/profile_256x256.png'

    expect(hatena.buildUrl('user', value)).toBe(expected)
  })

  it('should read the default image as a placeholder', () => {
    const value =
      'https://cdn.profile-image.st-hatena.com/default_profile_images/profile_256x256.png'
    const isPlaceholder = hatena.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })
})
