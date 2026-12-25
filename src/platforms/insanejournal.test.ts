import { describe, expect, it } from 'bun:test'
import { insanejournal } from './insanejournal.js'

describe('insanejournal', () => {
  describe('getFeedUrl', () => {
    it('should build the posts feed from a journal page that writes its own scheme', () => {
      const value = 'https://www.insanejournal.com/users/stark/'
      const expected = 'https://stark.insanejournal.com/data/rss'
      const page = insanejournal.pages.readUrl(value)

      expect(insanejournal.feeds.getFeedUrl('posts', { values: page?.values })).toBe(expected)
    })
  })
})
