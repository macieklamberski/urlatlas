import { describe, expect, it } from 'bun:test'
import { lobsters } from './lobsters.js'

describe('lobsters', () => {
  it('should build the avatar of a user', () => {
    const value = { username: 'pushcx' }
    const expected = 'https://lobste.rs/avatars/pushcx-100.png'

    expect(lobsters.buildUrl('user', value)).toBe(expected)
  })

  it('should build the image of the owner of a user-stories feed', () => {
    const value = { username: 'pushcx' }
    const expected = 'https://lobste.rs/avatars/pushcx-100.png'

    expect(lobsters.buildUrl('user-stories', value)).toBe(expected)
  })
})
