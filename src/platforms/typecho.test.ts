import { describe, expect, it } from 'bun:test'
import { typecho } from './typecho.js'

describe('typecho', () => {
  describe('pages', () => {
    it('should build the feed of the directory a page names', () => {
      const value = 'https://example.com/index.php/archives/13/'
      const options = { base: [] }
      const page = typecho.pages.readUrl(value, options)
      const expected = 'https://example.com/feed/archives/13/'

      expect(typecho.feeds.getFeedUrl('page', { values: page?.values ?? {}, format: 'rss' })).toBe(
        expected,
      )
    })
  })
})
