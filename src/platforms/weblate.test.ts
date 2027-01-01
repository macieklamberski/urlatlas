import { describe, expect, it } from 'bun:test'
import { weblate } from './weblate.js'

describe('weblate', () => {
  describe('pages', () => {
    it('should build the feed of one translation for its editor', () => {
      const value = 'https://example.com/translate/garden/website/fr/'
      const expected = 'https://example.com/exports/rss/garden/website/fr/'
      const options = { isAnyHost: true }
      const page = weblate.pages.readUrl(value, options)

      expect(weblate.feeds.getFeedUrl('component', { values: page?.values })).toBe(expected)
    })
  })
})
