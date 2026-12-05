import { describe, expect, it } from 'bun:test'
import { goodreads } from './goodreads.js'

describe('goodreads', () => {
  it('should write a smaller avatar as the largest', () => {
    const value = 'https://images.gr-assets.com/users/1506617226p5/1.jpg'
    const expected = 'https://images.gr-assets.com/users/1506617226p8/1.jpg'

    expect(goodreads.getMainFaviconUrl(value)).toBe(expected)
  })

  it('should read the silhouette as a placeholder', () => {
    const value =
      'https://s.gr-assets.com/assets/nophoto/user/u_200x266-e183445fd1a1b5cc7075bb1cf7043306.png'
    const expected = 'placeholder'
    const key = goodreads.readUrl(value)?.key

    expect(key).toBe(expected)
  })
})
