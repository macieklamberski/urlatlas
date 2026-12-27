import { describe, expect, it } from 'bun:test'
import { omeka } from './omeka.js'

describe('omeka', () => {
  describe('getFeedUrl', () => {
    it('should keep the spelling of a tag read from its page', () => {
      const page = omeka.pages.readUrl('https://alice.omeka.net/items/browse/tag/Hyde+Park')
      const feedUrl = omeka.feeds.getFeedUrl('filtered-items', {
        values: page?.values,
        rawValues: page?.rawValues,
        format: 'atom',
      })
      const expected = 'https://alice.omeka.net/items/browse/tag/Hyde+Park?output=atom'

      expect(feedUrl).toBe(expected)
    })

    it('should keep the query of a browse page on a later page', () => {
      const page = omeka.pages.readUrl('https://alice.omeka.net/items/browse?search=maps&page=2')
      const feedUrl = omeka.feeds.getFeedUrl('items', {
        values: page?.values,
        rawValues: page?.rawValues,
        format: 'atom',
      })
      const expected = 'https://alice.omeka.net/items/browse?search=maps&output=atom'

      expect(feedUrl).toBe(expected)
    })
  })
})
