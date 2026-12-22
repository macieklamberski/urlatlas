import { describe, expect, it } from 'bun:test'
import { observable } from './observable.js'

describe('observable', () => {
  it('should build the API URL of a user with its pointer', () => {
    const value = { owner: 'mbostock' }
    const expected = 'https://api.observablehq.com/user/@mbostock'

    expect(observable.buildUrl('user', value)).toEqual(expected)
  })

  it('should build the user API URL of the owner of a collection', () => {
    const value = {
      owner: 'mbostock',
      collection: 'd3',
    }
    const expected = 'https://api.observablehq.com/user/@mbostock'

    expect(observable.buildUrl('collection', value)).toBe(expected)
  })
})
