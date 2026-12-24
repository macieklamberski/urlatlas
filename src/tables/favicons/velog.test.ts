import { describe, expect, it } from 'bun:test'
import type { FaviconEntry } from '../../types.js'
import { velog } from './velog.js'

describe('velog', () => {
  it('should read the default thumbnail on velcdn.com as a placeholder', () => {
    const value = 'https://velcdn.com/images/user-thumbnail.png'
    const expected = 'placeholder'
    const key = velog.readUrl(value)?.key

    expect(key).toBe(expected)
  })

  it('should escape a quote and a backslash in the name of a user', () => {
    const value = { username: 'al"i\\ce' }
    const expected: FaviconEntry = {
      uri: 'https://v2.velog.io/graphql?query={user(username:%22al\\%22i\\\\ce%22){profile{thumbnail}}}',
      key: 'api',
      pointers: ['/data/user/profile/thumbnail'],
    }

    expect(velog.getFaviconEntry('api', { values: value })).toEqual(expected)
  })

  it('should write an upload as its square crop', () => {
    const value = 'https://velog.velcdn.com/images/alice/profile/0f3c/avatar.png'
    const expected =
      'https://velog.velcdn.com/cdn-cgi/image/width=256,height=256,fit=cover/images/alice/profile/0f3c/avatar.png'

    expect(velog.getMainFaviconUrl(value)).toBe(expected)
  })

  it('should write an upload on the old host as its square crop', () => {
    const value = 'https://images.velog.io/images/alice/profile/0f3c/avatar.png'
    const expected =
      'https://velog.velcdn.com/cdn-cgi/image/width=256,height=256,fit=cover/images/alice/profile/0f3c/avatar.png'

    expect(velog.getMainFaviconUrl(value)).toBe(expected)
  })

  it('should write a profile thumbnail as its square crop', () => {
    const value = 'https://images.velog.io/profiles/alice/thumbnails/1545967641.548.jpeg'
    const expected =
      'https://velog.velcdn.com/cdn-cgi/image/width=256,height=256,fit=cover/profiles/alice/thumbnails/1545967641.548.jpeg'

    expect(velog.getMainFaviconUrl(value)).toBe(expected)
  })

  it('should keep the square crop of a profile thumbnail', () => {
    const value =
      'https://velog.velcdn.com/cdn-cgi/image/width=256,height=256,fit=cover/profiles/alice/thumbnails/1545967641.548.jpeg'
    const expected =
      'https://velog.velcdn.com/cdn-cgi/image/width=256,height=256,fit=cover/profiles/alice/thumbnails/1545967641.548.jpeg'

    expect(velog.getMainFaviconUrl(value)).toBe(expected)
  })

  it('should read the default thumbnail as a placeholder', () => {
    const value = 'https://velog.velcdn.com/images/user-thumbnail.png'
    const expected = 'placeholder'
    const key = velog.readUrl(value)?.key

    expect(key).toBe(expected)
  })

  it('should build the GraphQL URL of a user with raw braces and its pointer', () => {
    const value = { username: 'alice' }
    const expected: FaviconEntry = {
      uri: 'https://v2.velog.io/graphql?query={user(username:%22alice%22){profile{thumbnail}}}',
      key: 'api',
      pointers: ['/data/user/profile/thumbnail'],
    }

    expect(velog.getFaviconEntry('api', { values: value })).toEqual(expected)
  })
})
