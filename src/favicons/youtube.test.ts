import { describe, expect, it } from 'bun:test'
import { youtube } from './youtube.js'

describe('youtube', () => {
  it('should write a smaller avatar as the largest', () => {
    const value = 'https://yt3.ggpht.com/def456=s48-c-k-c0x00ffffff-no-rj'
    const expected = 'https://yt3.ggpht.com/def456=s900-c-k-c0x00ffffff-no-rj'

    expect(youtube.getMainFaviconUrl(value)).toBe(expected)
  })

  it('should keep the largest avatar', () => {
    const value = 'https://yt3.googleusercontent.com/abc123=s900-c-k-c0x00ffffff-no-rj'
    const expected = 'https://yt3.googleusercontent.com/abc123=s900-c-k-c0x00ffffff-no-rj'

    expect(youtube.getMainFaviconUrl(value)).toBe(expected)
  })
})
