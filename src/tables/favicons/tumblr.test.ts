import { describe, expect, it } from 'bun:test'
import { tumblr } from './tumblr.js'

describe('tumblr', () => {
  it('should build the avatar of a blog', () => {
    const value = { blog: 'staff' }
    const expected = 'https://api.tumblr.com/v2/blog/staff/avatar/512'

    expect(tumblr.getFaviconUrl('icon', { values: value })).toBe(expected)
  })
})
