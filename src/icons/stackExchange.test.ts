import { describe, expect, it } from 'bun:test'
import { stackExchange } from './stackExchange.js'

describe('stackExchange', () => {
  it('should build the API URL of a user on a site', () => {
    const value = {
      userId: '22656',
      host: 'stackoverflow.com',
    }
    const expected = 'https://api.stackexchange.com/2.3/users/22656?site=stackoverflow.com'

    expect(stackExchange.buildUrl('user', value)).toBe(expected)
  })

  it('should build the API URL of a user on a network site', () => {
    const value = {
      userId: '2',
      host: 'math.stackexchange.com',
    }
    const expected = 'https://api.stackexchange.com/2.3/users/2?site=math.stackexchange.com'

    expect(stackExchange.buildUrl('user', value)).toBe(expected)
  })

  it('should give the profile image pointer of a user', () => {
    const value = {
      userId: '22656',
      host: 'stackoverflow.com',
    }
    const expected = ['/items/0/profile_image']
    const entry = stackExchange.getIconEntry('user', value)

    expect(entry?.pointers).toEqual(expected)
  })
})
