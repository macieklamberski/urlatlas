import { describe, expect, it } from 'bun:test'
import { homeland } from './homeland.js'

describe('homeland', () => {
  describe('getFeedUrl', () => {
    it('should build the feed of the user a page names', () => {
      const value = 'https://example.org/jelly-g'
      const page = homeland.pages.readUrl(value, { isAnyHost: true })
      const expected = 'https://example.org/jelly-g/feed'

      expect(homeland.feeds.getFeedUrl('user', { values: page?.values ?? {} })).toBe(expected)
    })
  })
})
