import { describe, expect, it } from 'bun:test'
import { observable } from './observable.js'

describe('observable', () => {
  it('should build the API URL of a user with its pointer', () => {
    const value = { owner: 'mbostock' }
    const expected = 'https://api.observablehq.com/user/@mbostock'

    expect(observable.buildUrl('user', value)).toEqual(expected)
  })
})
