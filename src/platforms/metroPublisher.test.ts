import { describe, expect, it } from 'bun:test'
import { metroPublisher } from './metroPublisher.js'

describe('metroPublisher', () => {
  describe('pages', () => {
    it('should build the feed of a section under another for its page', () => {
      const value = 'https://example.com/arts-entertainment/books'
      const expected = 'https://example.com/arts-entertainment/books/index.rss'
      const options = { isAnyHost: true }
      const page = metroPublisher.pages.readUrl(value, options)

      expect(metroPublisher.feeds.getFeedUrl('section', { values: page?.values })).toBe(expected)
    })
  })
})
