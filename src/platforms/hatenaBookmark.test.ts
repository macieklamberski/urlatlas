import { describe, expect, it } from 'bun:test'
import { hatenaBookmark } from './hatenaBookmark.js'

describe('hatenaBookmark', () => {
  describe('getFeedUrl', () => {
    it.each(hatenaBookmark.values.category)(
      'should build the hot entries feed of the listed category %s',
      (category) => {
        const value = { category }

        expect(hatenaBookmark.feeds.getFeedUrl('hot-category', { values: value })).toBeDefined()
      },
    )
  })
})
