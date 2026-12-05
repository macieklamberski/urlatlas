import { describe, expect, it } from 'bun:test'
import { lobsters } from './lobsters.js'

describe('lobsters', () => {
  it('should build the avatar of a user', () => {
    const value = { username: 'pushcx' }
    const expected = 'https://lobste.rs/avatars/pushcx-100.png'

    expect(lobsters.getFaviconUrl('icon', { values: value })).toBe(expected)
  })
})
