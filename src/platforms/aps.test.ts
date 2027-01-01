import { describe, expect, it } from 'bun:test'
import { aps } from './aps.js'

describe('aps', () => {
  describe('getFeedUrl', () => {
    it('should build the feed of a renamed journal read from its page', () => {
      const page = aps.pages.readUrl('https://journals.aps.org/prper/')
      const feedUrl = aps.feeds.getFeedUrl('journal', {
        values: page?.values,
        rawValues: page?.rawValues,
      })
      const expected = 'https://feeds.aps.org/rss/recent/prstper.xml'

      expect(feedUrl).toBe(expected)
    })
  })
})
