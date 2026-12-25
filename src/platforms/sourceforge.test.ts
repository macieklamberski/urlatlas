import { describe, expect, it } from 'bun:test'
import { sourceforge } from './sourceforge.js'

describe('sourceforge', () => {
  describe('getFeedUrl', () => {
    it('should build the files feed of the folder a files page names', () => {
      const value = 'https://sourceforge.net/projects/example/files/Win%2064/Release/'
      const page = sourceforge.pages.readUrl(value)
      const expected = 'https://sourceforge.net/projects/example/rss?path=/Win%2064/Release'

      expect(sourceforge.feeds.getFeedUrl('files-folder', { values: page?.values ?? {} })).toBe(
        expected,
      )
    })
  })
})
