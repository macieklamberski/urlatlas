import { describe, expect, it } from 'bun:test'
import { prlog } from './prlog.js'

describe('prlog', () => {
  describe('getFeedUrl', () => {
    it('should keep a raw + in a pressroom id read from its page', () => {
      const page = prlog.pages.readUrl('https://pressroom.prlog.org/C+Plus/')
      const feedUrl = prlog.feeds.getFeedUrl('press-releases', {
        values: page?.values,
        rawValues: page?.rawValues,
      })
      const expected = 'https://pressroom.prlog.org/c+plus/latest.xml'

      expect(feedUrl).toBe(expected)
    })
  })
})
