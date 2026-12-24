import { describe, expect, it } from 'bun:test'
import type { IconEntry } from '../../types.js'
import { artstation } from './artstation.js'

const defaultAvatarUrls = [
  'https://www.artstation.com/assets/default_avatar.jpg',
  'https://i1.wp.com/www.artstation.com/assets/default_avatar.jpg',
  'https://i2.wp.com/www.artstation.com/assets/default_avatar.jpg',
  'https://i3.wp.com/www.artstation.com/assets/default_avatar.jpg',
]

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

  it('should read the default avatar through the Gravatar proxy as a placeholder', () => {
    const value = 'https://i0.wp.com/www.artstation.com/assets/default_avatar.jpg?ssl=1'
    const isPlaceholder = artstation.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it.each(defaultAvatarUrls)('should read %s as a placeholder', (value) => {
    const isPlaceholder = artstation.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should give the avatar of the owner of a portfolio feed', () => {
    const value = { username: 'rossdraws' }
    const expected: IconEntry<'portfolio'> = {
      uri: 'https://www.artstation.com/users/rossdraws.json',
      key: 'portfolio',
      pointers: ['/large_avatar_url'],
    }

    expect(artstation.getIconEntry('portfolio', value)).toEqual(expected)
  })
})
