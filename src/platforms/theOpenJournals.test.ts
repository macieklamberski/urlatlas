import { describe, expect, it } from 'bun:test'
import { theOpenJournals } from './theOpenJournals.js'

describe('theOpenJournals', () => {
  describe('getFeedUrl', () => {
    it('should keep the + of a language read from its page', () => {
      const page = theOpenJournals.pages.readUrl('https://joss.theoj.org/papers/in/C++')
      const feedUrl = theOpenJournals.feeds.getFeedUrl('language', {
        values: page?.values,
        rawValues: page?.rawValues,
      })
      const expected = 'https://joss.theoj.org/papers/in/C++.atom'

      expect(feedUrl).toBe(expected)
    })
  })
})
