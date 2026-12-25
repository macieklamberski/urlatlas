import { describe, expect, it } from 'bun:test'
import { podomatic } from './podomatic.js'

describe('podomatic', () => {
  describe('getFeedUrl', () => {
    it('should build the feed of the show a directory page names', () => {
      const page = podomatic.pages.readUrl('https://www.podomatic.com/podcasts/example-show')
      const feedUrl = podomatic.feeds.getFeedUrl('show', { values: page?.values })
      const expected = 'https://example-show.podomatic.com/rss2.xml'

      expect(feedUrl).toBe(expected)
    })
  })
})
