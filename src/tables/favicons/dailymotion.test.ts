import { describe, expect, it } from 'bun:test'
import type { FaviconEntry } from '../../types.js'
import { dailymotion } from './dailymotion.js'

describe('dailymotion', () => {
  it('should build the API URL of a user with its pointer', () => {
    const value = { username: 'dailymotion' }
    const expected: FaviconEntry = {
      uri: 'https://api.dailymotion.com/user/dailymotion?fields=avatar_720_url',
      key: 'api',
      pointers: ['/avatar_720_url'],
    }

    expect(dailymotion.getFaviconEntry('api', { values: value })).toEqual(expected)
  })

  it('should build the API URL of a playlist with a pointer to its dotted key', () => {
    const value = { id: 'x6hynp' }
    const expected: FaviconEntry = {
      uri: 'https://api.dailymotion.com/playlist/x6hynp?fields=owner.avatar_720_url',
      key: 'api',
      pointers: ['/owner.avatar_720_url'],
    }

    expect(dailymotion.getFaviconEntry('api', { values: value })).toEqual(expected)
  })

  it('should read the generic silhouette as a placeholder', () => {
    const value = 'https://s1.dmcdn.net/d/5000002HraHpp/720x720'
    const expected = 'placeholder'
    const key = dailymotion.readUrl(value)?.key

    expect(key).toBe(expected)
  })

  it('should not read an uploaded avatar', () => {
    const value = 'https://s1.dmcdn.net/u/QIeO1h3O8dH9GPIR/720x720'

    expect(dailymotion.readUrl(value)).toBeUndefined()
  })
})
