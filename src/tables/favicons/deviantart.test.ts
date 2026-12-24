import { describe, expect, it } from 'bun:test'
import type { FaviconEntry, FaviconSpellings } from '../../types.js'
import { deviantart } from './deviantart.js'

describe('deviantart', () => {
  it('should build each extension of an avatar under the lowercased letters of the name', () => {
    const value = { username: 'Yuumei' }
    const expected: FaviconSpellings = {
      uri: [
        'https://a.deviantart.net/avatars-big/y/u/yuumei.jpg',
        'https://a.deviantart.net/avatars-big/y/u/yuumei.gif',
        'https://a.deviantart.net/avatars-big/y/u/yuumei.png',
      ],
      key: 'icon',
    }

    expect(deviantart.getFaviconSpellings('icon', { values: value })).toEqual(expected)
  })

  it('should return the main spelling of an avatar as one string', () => {
    const value = { username: 'ArtistName' }
    const expected: FaviconEntry = {
      uri: 'https://a.deviantart.net/avatars-big/a/r/artistname.jpg',
      key: 'icon',
    }

    expect(deviantart.getFaviconEntry('icon', { values: value })).toEqual(expected)
  })

  it('should build no avatar for a name of one letter', () => {
    const value = { username: 'a' }

    expect(deviantart.getFaviconUrl('icon', { values: value })).toBeUndefined()
  })

  it('should write another extension as the jpg', () => {
    const value = 'https://a.deviantart.net/avatars-big/a/r/artistname.gif'
    const expected = 'https://a.deviantart.net/avatars-big/a/r/artistname.jpg'

    expect(deviantart.getMainFaviconUrl(value)).toBe(expected)
  })
})
