import { describe, expect, it } from 'bun:test'
import { gravatar } from './gravatar.js'

describe('gravatar', () => {
  describe('favicons', () => {
    it('should write a small avatar as the largest, keeping its rating', () => {
      const value =
        'https://secure.gravatar.com/avatar/b7b59a60d69cdb2ff36f363fb953cdbc?rating=PG&size=48&border=&default=https%3A%2F%2Fs.ltrbxd.com%2Fstatic%2Fimg%2Favatar48.png'
      const expected =
        'https://secure.gravatar.com/avatar/b7b59a60d69cdb2ff36f363fb953cdbc?size=500&default=404&rating=PG'

      expect(gravatar.favicons.getMainFaviconUrl(value)).toBe(expected)
    })

    it('should write a short spelling as the largest', () => {
      const value =
        'https://secure.gravatar.com/avatar/adcd204e48241a6528220c7450334cc5ffab2ea1c6a89d3d0ada01d01ed2b49e?s=80&d=identicon'
      const expected =
        'https://secure.gravatar.com/avatar/adcd204e48241a6528220c7450334cc5ffab2ea1c6a89d3d0ada01d01ed2b49e?size=500&default=404'

      expect(gravatar.favicons.getMainFaviconUrl(value)).toBe(expected)
    })
  })
})
