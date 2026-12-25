import { describe, expect, it } from 'bun:test'
import { substack } from './substack.js'

describe('substack', () => {
  describe('pages', () => {
    it('should build the newsletter feed of a shared link', () => {
      const value = 'https://open.substack.com/pub/alice/p/post-slug'
      const values = substack.pages.readUrl(value)?.values
      const expected = 'https://alice.substack.com/feed'

      expect(substack.feeds.getFeedUrl('newsletter', { values })).toBe(expected)
    })
  })
})
