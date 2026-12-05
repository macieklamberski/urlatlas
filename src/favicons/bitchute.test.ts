import { describe, expect, it } from 'bun:test'
import { bitchute } from './bitchute.js'

describe('bitchute', () => {
  it('should read the share image as a placeholder', () => {
    const value = 'https://bcfiles.bitchute.com/img/share/bc-sharing.webp'
    const expected = 'placeholder'
    const key = bitchute.readUrl(value)?.key

    expect(key).toBe(expected)
  })

  it('should write the large channel image as the square one', () => {
    const value = 'https://static-3.bitchute.com/live/channel_images/aBcDeFgH1234/xYz987_large.jpg'
    const expected =
      'https://static-3.bitchute.com/live/channel_images/aBcDeFgH1234/xYz987_medium.jpg'

    expect(bitchute.getMainFaviconUrl(value)).toBe(expected)
  })
})
