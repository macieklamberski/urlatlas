import { describe, expect, it } from 'bun:test'
import { arena } from './arena.js'

describe('arena', () => {
  it('should read the share image as a placeholder', () => {
    const value = 'https://www.are.na/og-image.png'
    const isPlaceholder = arena.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should build the API URL of a channel', () => {
    const value = { channel: 'arena-influences' }
    const expected = 'https://api.are.na/v2/channels/arena-influences?per=1'

    expect(arena.buildUrl('channel', value)).toBe(expected)
  })

  it('should build the API URL of a user', () => {
    const value = { username: 'cab' }
    const expected = 'https://api.are.na/v2/users/cab'

    expect(arena.buildUrl('profile', value)).toBe(expected)
  })

  it('should give the avatar pointer of a user', () => {
    const value = { username: 'cab' }
    const expected = ['/avatar_image/display']
    const entry = arena.getIconEntry('profile', value)

    expect(entry?.pointers).toEqual(expected)
  })

  it('should write the medium rendition as the large one, keeping its cache key', () => {
    const value =
      'https://static.avatars.are.na/4094/medium_f3db7f44de1bb70e00b733c71b6ac80e.jpg?1496713662'
    const expected =
      'https://static.avatars.are.na/4094/large_f3db7f44de1bb70e00b733c71b6ac80e.jpg?1496713662'

    expect(arena.getMainUrl(value)).toBe(expected)
  })

  it('should write a small avatar as the large one', () => {
    const value =
      'https://static.avatars.are.na/4094/small_f3db7f44de1bb70e00b733c71b6ac80e.jpg?1496713662'
    const expected =
      'https://static.avatars.are.na/4094/large_f3db7f44de1bb70e00b733c71b6ac80e.jpg?1496713662'

    expect(arena.getMainUrl(value)).toBe(expected)
  })
})
