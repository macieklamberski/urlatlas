import { describe, expect, it } from 'bun:test'
import { telligent } from './telligent.js'

describe('telligent', () => {
  describe('pages', () => {
    it('should build the blog feed of Community Server for the variant of its page', () => {
      const value = 'https://example.com/blogs/anna/default.aspx'
      const expected = 'https://example.com/blogs/anna/rss.aspx'
      const options = { isAnyHost: true }
      const page = telligent.pages.readUrl(value, options)
      const feed = telligent.feeds.getFeedUrl('blog', {
        values: page?.values,
        format: 'rss',
        variant: page?.row.variant,
      })

      expect(feed).toBe(expected)
    })

    it('should build the blog feed of a group for its page', () => {
      const value = 'https://example.com/clubs/gardening/b/seasons'
      const expected = 'https://example.com/clubs/gardening/b/seasons/rss'
      const options = { isAnyHost: true }
      const page = telligent.pages.readUrl(value, options)

      expect(telligent.feeds.getFeedUrl('blog', { values: page?.values })).toBe(expected)
    })
  })
})
