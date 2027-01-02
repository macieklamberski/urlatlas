import { describe, expect, it } from 'bun:test'
import { arxiv } from './arxiv.js'

describe('arxiv', () => {
  describe('getFeedUrl', () => {
    it('should build the feed of a category read from its page', () => {
      const page = arxiv.pages.readUrl('https://arxiv.org/list/cs.AI/recent')
      const feedUrl = arxiv.feeds.getFeedUrl('category', {
        values: page?.values,
        rawValues: page?.rawValues,
      })
      const expected = 'https://rss.arxiv.org/rss/cs.AI'

      expect(feedUrl).toBe(expected)
    })
  })
})
