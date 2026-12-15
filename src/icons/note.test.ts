import { describe, expect, it } from 'bun:test'
import { note } from './note.js'

describe('note', () => {
  it('should build the creators API URL of a user with its pointer', () => {
    const value = { username: 'info' }
    const expected = 'https://note.com/api/v2/creators/info'

    expect(note.buildUrl('user', value)).toEqual(expected)
  })
})
