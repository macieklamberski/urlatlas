import { describe, expect, it } from 'bun:test'
import { weblogLol } from './weblogLol.js'

describe('weblogLol', () => {
  it('should build the profile picture of a blog address', () => {
    const value = { address: 'adam' }
    const expected = 'https://profiles.cache.lol/adam/picture'

    expect(weblogLol.buildUrl('blog', value)).toBe(expected)
  })
})
