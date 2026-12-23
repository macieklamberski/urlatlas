import { describe, expect, it } from 'bun:test'
import { hatenaBookmark } from './hatenaBookmark.js'

describe('hatenaBookmark', () => {
  it('should build the icon of a user as the hatena table does', () => {
    const value = { username: 'hatenabookmark' }
    const expected =
      'https://cdn.profile-image.st-hatena.com/users/hatenabookmark/profile_256x256.png'

    expect(hatenaBookmark.buildUrl('user', value)).toBe(expected)
  })
})
