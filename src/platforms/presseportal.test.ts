import { describe, expect, it } from 'bun:test'
import { presseportal } from './presseportal.js'

describe('presseportal', () => {
  describe('getFeedUrl', () => {
    it('should keep a Latin-1 escape in a region read from its page', () => {
      const page = presseportal.pages.readUrl('https://www.presseportal.de/r/K%F6ln')
      const feedUrl = presseportal.feeds.getFeedUrl('region', {
        values: page?.values,
        rawValues: page?.rawValues,
      })
      const expected = 'https://www.presseportal.de/rss/r/K%F6ln.rss2'

      expect(feedUrl).toBe(expected)
    })
  })
})
