import { describe, expect, it } from 'bun:test'
import { microblog } from './microblog.js'

describe('microblog', () => {
  it('should build the avatar of a user', () => {
    const value = { username: 'manton' }
    const expected = 'https://micro.blog/manton/avatar.jpg'

    expect(microblog.getFaviconUrl('icon', { values: value })).toBe(expected)
  })
})
