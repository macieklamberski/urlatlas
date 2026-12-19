import { describe, expect, it } from 'bun:test'
import { hearthis } from './hearthis.js'

describe('hearthis', () => {
  it('should build the API URL of a profile', () => {
    const value = { username: 'respectmusic' }
    const expected = 'https://api-v2.hearthis.at/respectmusic/'

    expect(hearthis.buildUrl('profile', value)).toBe(expected)
  })

  it('should give the avatar pointer of a profile', () => {
    const value = { username: 'respectmusic' }
    const expected = ['/avatar_url']
    const entry = hearthis.getIconEntry('profile', value)

    expect(entry?.pointers).toEqual(expected)
  })
})
