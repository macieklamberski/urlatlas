import { describe, expect, it } from 'bun:test'
import { deviantart } from './deviantart.js'

describe('deviantart', () => {
  it('should build each extension of an avatar under the lowercased letters of the name', () => {
    const value = { username: 'Yuumei' }
    const expected = [
      'https://a.deviantart.net/avatars-big/y/u/yuumei.jpg',
      'https://a.deviantart.net/avatars-big/y/u/yuumei.gif',
      'https://a.deviantart.net/avatars-big/y/u/yuumei.png',
    ]

    expect(deviantart.buildUrls('profile', value)).toEqual(expected)
  })

  it('should build the jpg of an avatar as its main spelling', () => {
    const value = { username: 'ArtistName' }
    const expected = 'https://a.deviantart.net/avatars-big/a/r/artistname.jpg'

    expect(deviantart.buildUrl('profile', value)).toBe(expected)
  })

  it('should build no avatar for a name of one letter', () => {
    const value = { username: 'a' }

    expect(deviantart.buildUrl('profile', value)).toBeUndefined()
  })

  it('should write another extension as the jpg', () => {
    const value = 'https://a.deviantart.net/avatars-big/a/r/artistname.gif'
    const expected = 'https://a.deviantart.net/avatars-big/a/r/artistname.jpg'

    expect(deviantart.getMainUrl(value)).toBe(expected)
  })

  it('should write the main URL of an avatar named in another letter case in lowercase', () => {
    const value = 'https://a.deviantart.net/avatars-big/Y/u/Yuumei.jpg'
    const expected = 'https://a.deviantart.net/avatars-big/y/u/yuumei.jpg'

    expect(deviantart.getMainUrl(value)).toBe(expected)
  })

  it('should read the default avatar as a placeholder', () => {
    const value = 'https://a.deviantart.net/avatars/default.gif'
    const isPlaceholder = deviantart.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should write a 50 pixel avatar as the 100 pixel one', () => {
    const value = 'https://a.deviantart.net/avatars/y/u/yuumei.jpg'
    const expected = 'https://a.deviantart.net/avatars-big/y/u/yuumei.jpg'

    expect(deviantart.getMainUrl(value)).toBe(expected)
  })
})
