import { describe, expect, it } from 'bun:test'
import type { FaviconEntry } from '../../types.js'
import { bookwyrm } from './bookwyrm.js'

describe('bookwyrm', () => {
  it('should build the actor URL of a user on its instance', () => {
    const value = { username: 'mouse' }
    const expected: FaviconEntry = {
      uri: 'https://bookwyrm.social/user/mouse.json',
      key: 'api',
      pointers: ['/icon/url'],
    }
    const site = bookwyrm.forSite('https://bookwyrm.social/user/mouse')

    expect(site?.getFaviconEntry('api', { values: value })).toEqual(expected)
  })

  it('should read the default avatar on any instance as a placeholder', () => {
    const value = 'https://bookwyrm.social/static/images/default_avi.jpg'
    const expected = 'placeholder'
    const key = bookwyrm.readUrl(value, { isAnyHost: true })?.key

    expect(key).toBe(expected)
  })

  it('should read the hashed default avatar on any instance as a placeholder', () => {
    const value = 'https://bookwyrm.de/static/images/default_avi.04133735eaa7.jpg'
    const expected = 'placeholder'
    const key = bookwyrm.readUrl(value, { isAnyHost: true })?.key

    expect(key).toBe(expected)
  })
})
