import { describe, expect, it } from 'bun:test'
import { nber } from './nber.js'

describe('nber', () => {
  describe('getFeedUrl', () => {
    it('should build the feed of a program read from its page', () => {
      const page = nber.pages.readUrl(
        'https://www.nber.org/programs-projects/programs-working-groups/asset-pricing',
      )
      const feedUrl = nber.feeds.getFeedUrl('program', {
        values: page?.values,
        rawValues: page?.rawValues,
      })
      const expected = 'https://back.nber.org/rss/newap.xml'

      expect(feedUrl).toBe(expected)
    })
  })
})
