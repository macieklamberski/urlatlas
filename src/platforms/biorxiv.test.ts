import { describe, expect, it } from 'bun:test'
import { biorxiv } from './biorxiv.js'

describe('biorxiv', () => {
  describe('getFeedUrl', () => {
    it('should build the feed of a subject read from its page', () => {
      const page = biorxiv.pages.readUrl('https://www.biorxiv.org/collection/cell-biology')
      const feedUrl = biorxiv.feeds.getFeedUrl('subject', {
        values: page?.values,
        rawValues: page?.rawValues,
      })
      const expected = 'https://connect.biorxiv.org/biorxiv_xml.php?subject=cell_biology'

      expect(feedUrl).toBe(expected)
    })
  })
})
