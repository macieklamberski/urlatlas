import { describe, expect, it } from 'bun:test'
import { pukiwiki } from './pukiwiki.js'

describe('pukiwiki', () => {
  describe('pages', () => {
    it('should build the feed of a script page in a folder from its read', () => {
      const value = 'http://example.com/examplewiki/index.php?FrontPage'
      const expected = 'http://example.com/examplewiki/index.php?cmd=rss'
      const page = pukiwiki.pages.readUrl(value, { isAnyHost: true })
      const values = { ...page?.values }

      expect(pukiwiki.feeds.getFeedUrl('recent-changes', { values })).toBe(expected)
    })
  })
})
