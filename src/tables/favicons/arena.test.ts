import { describe, expect, it } from 'bun:test'
import type { FaviconEntry } from '../../types.js'
import { arena } from './arena.js'

describe('arena', () => {
  it('should read the share image as a placeholder', () => {
    const value = 'https://www.are.na/og-image.png'
    const expected = 'placeholder'
    const key = arena.readUrl(value)?.key

    expect(key).toBe(expected)
  })

  it('should build the API URL of a channel with its pointer', () => {
    const value = { channel: 'arena-influences' }
    const expected: FaviconEntry = {
      uri: 'https://api.are.na/v2/channels/arena-influences?per=1',
      key: 'api',
      pointers: ['/user/avatar_image/display'],
    }

    expect(arena.getFaviconEntry('api', { values: value })).toEqual(expected)
  })

  it('should write the medium rendition as the large one, keeping its cache key', () => {
    const value =
      'https://static.avatars.are.na/4094/medium_f3db7f44de1bb70e00b733c71b6ac80e.jpg?1496713662'
    const expected =
      'https://static.avatars.are.na/4094/large_f3db7f44de1bb70e00b733c71b6ac80e.jpg?1496713662'

    expect(arena.getMainFaviconUrl(value)).toBe(expected)
  })
})
