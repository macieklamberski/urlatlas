import { describe, expect, it } from 'bun:test'
import { datalifeEngine } from './datalifeEngine.js'

describe('datalifeEngine', () => {
  describe('pages', () => {
    it('should build the feed of the site for a tag page', () => {
      const value = 'https://example.com/tags/spring/'
      const expected = 'https://example.com/rss.xml'
      const options = { isAnyHost: true }
      const page = datalifeEngine.pages.readUrl(value, options)

      expect(datalifeEngine.feeds.getFeedUrl('site', { values: page?.values })).toBe(expected)
    })

    it('should build the feed of a user named in windows-1251 escapes with the same escapes', () => {
      const value = 'https://example.com/user/%C0%ED%ED%E0/'
      const expected = 'https://example.com/user/%C0%ED%ED%E0/rss.xml'
      const options = { isAnyHost: true }
      const page = datalifeEngine.pages.readUrl(value, options)

      expect(datalifeEngine.feeds.getFeedUrl('user', { values: page?.values })).toBe(expected)
    })
  })
})
