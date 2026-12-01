import { describe, expect, it } from 'bun:test'
import { x } from './x.js'

describe('x', () => {
  describe('favicons', () => {
    it('should write the small avatar as the largest', () => {
      const value = 'https://pbs.twimg.com/profile_images/1577593821516693504/Gf8Clizb_normal.jpg'
      const expected =
        'https://pbs.twimg.com/profile_images/1577593821516693504/Gf8Clizb_400x400.jpg'

      expect(x.favicons.getMainFaviconUrl(value)).toBe(expected)
    })
  })
})
