import { describe, expect, it } from 'bun:test'
import { arxiv } from './arxiv.js'

describe('arxiv', () => {
  describe('getFeedUrl', () => {
    it('should keep the + between two categories read from their page', () => {
      const page = arxiv.pages.readUrl('https://arxiv.org/list/cs.AI+q-bio.NC/recent')
      const feedUrl = arxiv.feeds.getFeedUrl('category', {
        values: page?.values,
        rawValues: page?.rawValues,
      })
      const expected = 'https://rss.arxiv.org/rss/cs.AI+q-bio.NC'

      expect(feedUrl).toBe(expected)
    })
  })
})
