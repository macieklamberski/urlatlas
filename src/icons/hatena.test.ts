import { describe, expect, it } from 'bun:test'
import { hatena } from './hatena.js'

const ownerKeys = [
  'bookmarks',
  'user-tag',
  'antenna',
  'group',
  'photos',
  'folder',
  'tag',
  'favorite',
  'stars',
  'star-friends',
  'model',
] as const

describe('hatena', () => {
  it('should build the icon of a user', () => {
    const value = { username: 'hatenabookmark' }
    const expected =
      'https://cdn.profile-image.st-hatena.com/users/hatenabookmark/profile_256x256.png'

    expect(hatena.buildUrl('user', value)).toBe(expected)
  })

  it('should read the default image as a placeholder', () => {
    const value =
      'https://cdn.profile-image.st-hatena.com/default_profile_images/profile_256x256.png'
    const isPlaceholder = hatena.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it.each(ownerKeys)('should build the image of the owner of a %s page or feed', (key) => {
    const value = { username: 'jkondo' }
    const expected = 'https://cdn.profile-image.st-hatena.com/users/jkondo/profile_256x256.png'

    expect(hatena.buildUrl(key, value)).toBe(expected)
  })

  it('should build the image of the author of a blog author page or feed', () => {
    const value = { author: 'hatenablog' }
    const expected = 'https://cdn.profile-image.st-hatena.com/users/hatenablog/profile_256x256.png'

    expect(hatena.buildUrl('author', value)).toBe(expected)
  })
})
