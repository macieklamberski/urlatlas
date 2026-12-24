import { describe, expect, it } from 'bun:test'
import { devto } from './devto.js'

describe('devto', () => {
  it('should build the users API URL of a profile first', () => {
    const value = { owner: 'ben' }
    const expected = 'https://dev.to/api/users/by_username?url=ben'

    expect(devto.buildUrl('profile', value)).toBe(expected)
  })

  it('should build the organizations API URL of a profile through its variant', () => {
    const value = { owner: 'devteam' }
    const expected = 'https://dev.to/api/organizations/devteam'
    const select = (row: (typeof devto.rows)[number]) => row.variant === 'organization'

    expect(devto.buildUrl('profile', value, { select })).toBe(expected)
  })

  it('should build the image of the owner of a posts feed', () => {
    const value = { owner: 'ben' }
    const expected = 'https://dev.to/api/users/by_username?url=ben'

    expect(devto.buildUrl('posts', value)).toBe(expected)
  })
})
