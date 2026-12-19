import { describe, expect, it } from 'bun:test'
import { discourse } from './discourse.js'

describe('discourse', () => {
  it('should build the avatar of a user on its forum', () => {
    const value = { username: 'steveklabnik' }
    const expected =
      'https://users.rust-lang.org/user_avatar/users.rust-lang.org/steveklabnik/240/1.png'
    const site = discourse.forSite('https://users.rust-lang.org/u/steveklabnik')

    expect(site?.buildUrl('user', value)).toBe(expected)
  })
})
