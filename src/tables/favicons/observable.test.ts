import { describe, expect, it } from 'bun:test'
import type { FaviconEntry } from '../../types.js'
import { observable } from './observable.js'

describe('observable', () => {
  it('should build the API URL of a user with its pointer', () => {
    const value = { owner: 'mbostock' }
    const expected: FaviconEntry = {
      uri: 'https://api.observablehq.com/user/@mbostock',
      key: 'api',
      pointers: ['/avatar_url'],
    }

    expect(observable.getFaviconEntry('api', { values: value })).toEqual(expected)
  })
})
