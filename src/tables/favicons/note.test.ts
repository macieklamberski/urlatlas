import { describe, expect, it } from 'bun:test'
import type { FaviconEntry } from '../../types.js'
import { note } from './note.js'

describe('note', () => {
  it('should build the creators API URL of a user with its pointer', () => {
    const value = { username: 'info' }
    const expected: FaviconEntry = {
      uri: 'https://note.com/api/v2/creators/info',
      key: 'api',
      pointers: ['/data/profileImageUrl'],
    }

    expect(note.getFaviconEntry('api', { values: value })).toEqual(expected)
  })
})
