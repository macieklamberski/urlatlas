import { describe, expect, it } from 'bun:test'
import { lobsters } from './lobsters.js'

describe('lobsters', () => {
  describe('getFeedUrl', () => {
    it('should keep the plus signs of a tag read from its page', () => {
      const page = lobsters.pages.readUrl('https://lobste.rs/t/c++')
      const feedUrl = lobsters.feeds.getFeedUrl('tag', {
        values: page?.values,
        rawValues: page?.rawValues,
      })
      const expected = 'https://lobste.rs/t/c++.rss'

      expect(feedUrl).toBe(expected)
    })
  })
})
