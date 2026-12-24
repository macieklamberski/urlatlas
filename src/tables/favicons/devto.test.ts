import { describe, expect, it } from 'bun:test'
import type { FaviconEntry } from '../../types.js'
import { devto } from './devto.js'

describe('devto', () => {
  it('should build the users API URL of a user', () => {
    const value = {
      values: { owner: 'ben' },
      variant: 'user',
    }
    const expected: FaviconEntry = {
      uri: 'https://dev.to/api/users/by_username?url=ben',
      key: 'api',
      pointers: ['/profile_image'],
    }

    expect(devto.getFaviconEntry('api', value)).toEqual(expected)
  })

  it('should build the organizations API URL of an organization', () => {
    const value = {
      values: { owner: 'devteam' },
      variant: 'organization',
    }
    const expected: FaviconEntry = {
      uri: 'https://dev.to/api/organizations/devteam',
      key: 'api',
      pointers: ['/profile_image'],
    }

    expect(devto.getFaviconEntry('api', value)).toEqual(expected)
  })
})
