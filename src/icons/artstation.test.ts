import { describe, expect, it } from 'bun:test'
import { artstation } from './artstation.js'

describe('artstation', () => {
  it('should build the API URL of a profile', () => {
    const value = { username: 'rossdraws' }
    const expected = 'https://www.artstation.com/users/rossdraws.json'

    expect(artstation.buildUrl('profile', value)).toBe(expected)
  })

  it('should give the avatar pointer of the profile', () => {
    const value = { username: 'rossdraws' }
    const expected = ['/large_avatar_url']
    const entry = artstation.getIconEntry('profile', value)

    expect(entry?.pointers).toEqual(expected)
  })
})
